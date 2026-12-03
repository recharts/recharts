import{R as t}from"./iframe-BUCaaPwV.js";import{R as p}from"./zIndexSlice-DhTIWN_q.js";import{C as m}from"./ComposedChart-CRDe7QbS.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-O_Dd2FzG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-IX_e05.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-PMI8xjNM.js";import"./index-BaxmhJKU.js";import"./index-C7dgTIL3.js";import"./RechartsWrapper-CGEVyI3L.js";import"./axisSelectors-DLpUDzzi.js";import"./polarAxisSelectors-BY038PlH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CjJv0Pvn.js";import"./index-Cr3Wxoqe.js";import"./index-C9AsCQ_G.js";import"./renderedTicksSlice-DldHbocl.js";import"./index-B59ujjCG.js";import"./fillDefinitions-DvPuhSGg.js";import"./CartesianChart-qPCjrcs_.js";import"./chartDataContext-DDSeeurb.js";import"./CategoricalChart-C0woF-xG.js";import"./getRadiusAndStrokeWidthFromDot-DiZX1Epf.js";import"./Layer-GAfpz1rX.js";import"./dataEntryStyles-CnvWZMMW.js";import"./Label-BxD6yuJn.js";import"./Text-nbccyvPv.js";import"./ZIndexLayer-Bz-3rI6H.js";import"./ActivePoints-DraILuDn.js";import"./Dot-CVniAgbW.js";import"./types-By6VhsdR.js";import"./activeStyles-CjjQsZxQ.js";import"./useAnimationId-Br1QCPeJ.js";import"./Symbols-5qe0FIQQ.js";import"./symbol-CTKvvtw8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BuUJ-Yta.js";import"./ActiveShapeUtils-73ig06lN.js";import"./Curve-C-i1JEvJ.js";import"./step-M4NNv8gf.js";import"./useZoomAwareAnimation-DcDDLgyI.js";import"./useEffectiveDataKey-Bu1JGuRw.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
