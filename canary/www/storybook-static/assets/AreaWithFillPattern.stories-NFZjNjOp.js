import{R as t}from"./iframe-JM72F1Sa.js";import{R as p}from"./zIndexSlice-B9GomPeq.js";import{C as m}from"./ComposedChart-BGxbValX.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Dkgpz5zs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLkgwWUp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CyNCZEXq.js";import"./index-DpywHXEf.js";import"./index-BXSvCEQ0.js";import"./RechartsWrapper-BoH10ey3.js";import"./axisSelectors-BruZzWIN.js";import"./viewport-DhOfJVBU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bbp20cez.js";import"./index-DjHkISQa.js";import"./renderedTicksSlice-oayBxs1M.js";import"./index-D5xuqwQA.js";import"./fillDefinitions-Dyvj0SXi.js";import"./CartesianChart-COuM1E7f.js";import"./chartDataContext-CZcPGBe6.js";import"./CategoricalChart-BPAtCmB_.js";import"./once-Cymp7K-m.js";import"./Layer-BSz83lEY.js";import"./dataEntryStyles-DFqv3yfa.js";import"./Label-Dz5CpRWf.js";import"./Text-B2IPzFVf.js";import"./ZIndexLayer-DyZBrmW-.js";import"./ActivePoints-BP66RvmH.js";import"./Dot-tW8yIF8B.js";import"./types-BleA0igh.js";import"./Symbols-DFJ-zIEU.js";import"./symbol-BmUZlZTm.js";import"./path-BBMZd4YL.js";import"./activeStyles-B77PHig1.js";import"./useAnimationId-CpEyv01l.js";import"./SetGraphicalItem-Cl7-hTzy.js";import"./useIsDotOffScreen-CUN1Sm1D.js";import"./zoomAnimationRegistry-Quynuvzz.js";import"./ActiveShapeUtils-DuFMB3Ch.js";import"./Curve-DTB3-UvZ.js";import"./step-CU6g2b6k.js";import"./useEffectiveDataKey-BySj-hrB.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,it as __namedExportsOrder,rt as default};
