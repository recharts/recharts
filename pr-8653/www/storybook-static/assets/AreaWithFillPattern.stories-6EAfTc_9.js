import{R as t}from"./iframe-Csh2hebI.js";import{R as p}from"./zIndexSlice-i3BjWj5T.js";import{C as m}from"./ComposedChart-CbfisODn.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-T7ROTwFv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BYG2R4-X.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B4jwP1ga.js";import"./index-DBFhoFHU.js";import"./index-jtJa743l.js";import"./RechartsWrapper-BBKTThCI.js";import"./axisSelectors-C39xnWX_.js";import"./polarAxisSelectors-B40bPghv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D74CJEtD.js";import"./index-BY_L_qiX.js";import"./renderedTicksSlice-B87m21uZ.js";import"./index-CSqi8GqJ.js";import"./fillDefinitions-DfrF0cfB.js";import"./CartesianChart-BdoL9iSo.js";import"./chartDataContext-D1_wqnL2.js";import"./CategoricalChart-C4_Oi4s6.js";import"./getMaxDotSize-Bocp9-RT.js";import"./dataEntryStyles-5QZITI0V.js";import"./Label-BsRiHCho.js";import"./Text-CMl7MdJ2.js";import"./ZIndexLayer-Blp17-dS.js";import"./Layer-CXBW94ue.js";import"./ActivePoints-9mibFM7-.js";import"./Dot-Cxc8Zo_S.js";import"./types-DJ0JcTQ6.js";import"./Symbols-C4E3cPOA.js";import"./symbol-BRyXCczP.js";import"./path-BBMZd4YL.js";import"./activeStyles-Bq4_vqIS.js";import"./useAnimationId-D8nxJkPr.js";import"./SetGraphicalItem-S7riCo3r.js";import"./ActiveShapeUtils-D9bzYGSg.js";import"./Curve-AGEqhxKL.js";import"./step-DV-2mSQ4.js";import"./useEffectiveDataKey-veSpOnD7.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
