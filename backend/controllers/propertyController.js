import {sql} from '../config/db.js'; 


export const getProperties = async (req, res) => {
    try {
        const properties=await sql`
        SELECT * FROM properties 
        ORDER BY created_at DESC
        
        `
        res.status(200).json({ success: true, data: properties});
        
    } catch (error) {
        console.error('Error creating property:', error);
        res.status(500).json({ message: 'Internal server error' });
        
    }

}
export const getProperty = async (req, res) => {
    const {id}=req.params;
    try {
        const property=await sql`
        SELECT * FROM properties WHERE id=${id}

        
        `;
        res.status(200).json({ success: true, data: property });
        if (property.length === 0) {
            return res.status(404).json({ success: false, message: 'Property not found' });
        }
    } catch (error) {
        console.error('Error fetching property:', error);
        res.status(500).json({ message: 'Internal server error' });
        
    }
}
export const createProperty = async (req, res) => {
    const {
        societyName,
        footfall,
        address,
        location,
        venueType,
        email,
        image,
        image2,
        image3,
        image4,
        description
    } = req.body;

    // Validation for required fields
    if (
        !societyName ||
        footfall === undefined ||
        !address ||
        !location ||
        !venueType ||
        !image ||
        !description
    ) {
        return res.status(400).json({ success: false, message: 'All required fields must be filled' });
    }

    try {
        const property = await sql`
            INSERT INTO properties (
                societyname, footfall, address, location, venuetype, email,
                image, image2, image3, image4, description
            ) VALUES (
                ${societyName}, ${footfall}, ${address}, ${location}, ${venueType}, ${email},
                ${image}, ${image2}, ${image3}, ${image4}, ${description}
            )
            RETURNING *;
        `;

        res.status(201).json({ success: true, data: property[0] });
    } catch (error) {
        console.error('Error creating property:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
export const updateProperty = async (req, res) => {
    const { id } = req.params;
    const {
        societyName,
        footfall,
        address,
        location,
        venueType,
        email,
        image,
        image2,
        image3,
        image4,
        description
    } = req.body;

    // Validate required fields
    if (
        !societyName ||
        footfall === undefined ||
        !address ||
        !location ||
        !venueType ||
        !image ||
        !description
    ) {
        return res.status(400).json({ success: false, message: 'All required fields must be filled' });
    }

    try {
        const updatedProperty = await sql`
        UPDATE properties
        SET
            societyname = ${societyName},
            footfall = ${footfall},
            address = ${address},
            location = ${location},
            venuetype = ${venueType},
            email = ${email},
            image = ${image},
            image2 = ${image2},
            image3 = ${image3},
            image4 = ${image4},
            description = ${description}
        WHERE id = ${id}
        RETURNING *;
        `;

        if (updatedProperty.length === 0) {
            return res.status(404).json({ success: false, message: 'Property not found' });
        }

        res.status(200).json({ success: true, data: updatedProperty[0] });
    } catch (error) {
        console.error('Error updating property:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const deleteProperty = async (req, res) => {
    const {id}=req.params;
    try{
        const deletedProperty=await sql`
        
        DELETE FROM properties WHERE id=${id} RETURNING *;
        `
        res.status(200).json({ success: true, data: deletedProperty[0] });

        if(deletedProperty.length === 0) {
            return res.status(404).json({ success: false, message: 'Property not found' });
        }

    }catch(error){
        console.error('Error deleting property:', error);
        res.status(500).json({ message: 'Internal server error' });

    }
}
