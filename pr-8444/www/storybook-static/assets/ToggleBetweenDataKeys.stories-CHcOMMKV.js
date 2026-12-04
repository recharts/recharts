import{r as p,R as t}from"./iframe-WYSJ9bia.js";import{L as n}from"./LineChart-Ddzkj0-y.js";import{R as s}from"./zIndexSlice-CnN3D3GI.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Cg75wFW_.js";import{X as d}from"./XAxis-BlNIYg6R.js";import{Y as y}from"./YAxis-B1jKAbFD.js";import{L as u}from"./Legend-B-m1ov-b.js";import{L as h}from"./Line-B2BLJowg.js";import{T as g}from"./Tooltip-DUjIeq1C.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-4zbmDVBs.js";import"./resolveDefaultProps-CU6OFE-Z.js";import"./get-cmkoey9f.js";import"./axisSelectors-B_IGqS8z.js";import"./redux-toolkit.esm-C4d_7vbZ.js";import"./index-C2C4RDID.js";import"./index-CTl9NIhQ.js";import"./polarAxisSelectors-DMN-Cedq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dk8hrBJD.js";import"./index-CG7lzNeI.js";import"./index-DshqwfsU.js";import"./renderedTicksSlice-CCZ4FoNc.js";import"./index-D5wupcAF.js";import"./fillDefinitions-C7s3Z_Pd.js";import"./CartesianChart-CJJdIfCy.js";import"./chartDataContext-D5Xc0yc5.js";import"./CategoricalChart-BL3JjEPx.js";import"./CartesianAxis-BQUCrPX6.js";import"./Layer-Dw9sFHlh.js";import"./Text-CmGpxMHa.js";import"./ZIndexLayer-BbC25w-J.js";import"./Label-DU5UJjdw.js";import"./types-DYNtjAcZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-ClgbMv_Y.js";import"./symbol-DURdSrP0.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C36Z_uEg.js";import"./uniqBy-D7MBAUvX.js";import"./iteratee-DjBW6WZz.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dodw4mbr.js";import"./Curve-DCrk_djg.js";import"./step-Byy2YlEp.js";import"./useZoomAwareAnimation-CaWKNtBg.js";import"./dataEntryStyles-DTAxQ-ET.js";import"./ActivePoints-DFd-_MFq.js";import"./Dot-Be5GixPc.js";import"./activeStyles-KAUMzBHJ.js";import"./useAnimationId-C12Jz33I.js";import"./ErrorBarContext-C7Ph0WCl.js";import"./SetGraphicalItem-CIk1VDpr.js";import"./ActiveShapeUtils-A8PuUCYz.js";import"./useEffectiveDataKey-1Ifbffdh.js";import"./Cross-Cqr00QIH.js";import"./Rectangle-CiEd9LKY.js";import"./util-Dxo8gN5i.js";import"./Sector-CjrKi_cI.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
