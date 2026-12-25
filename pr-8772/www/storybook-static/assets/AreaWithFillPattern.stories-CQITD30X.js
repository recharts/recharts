import{R as t}from"./iframe-BAEdY-UB.js";import{R as p}from"./zIndexSlice-CEDOkPPZ.js";import{C as m}from"./ComposedChart-DNmsZsI_.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CFmjbfm2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-20xA80er.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-I56mrx0Y.js";import"./index-C-VClllc.js";import"./index-Dkxh3UPc.js";import"./RechartsWrapper-B28CHJLe.js";import"./axisSelectors-CbO8QMxl.js";import"./polarAxisSelectors-BzYcvrR9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DK2LWjxp.js";import"./index-DCFln26a.js";import"./renderedTicksSlice-DsHYbH00.js";import"./index-DFgTYTsf.js";import"./fillDefinitions-_YsnRtdK.js";import"./CartesianChart-DuCkXIFL.js";import"./chartDataContext-BX2fpsZF.js";import"./CategoricalChart-1APGZb1y.js";import"./once-Cymp7K-m.js";import"./Layer-VosZ5swt.js";import"./dataEntryStyles-C4CCoXBA.js";import"./Label-GMmpwBsH.js";import"./Text-uykBUvNg.js";import"./ZIndexLayer-bmBFPXSo.js";import"./ActivePoints-Cau1NRfm.js";import"./Dot-Bw2xpxIB.js";import"./types-IWSV7bPH.js";import"./Symbols-BR_p2Zmb.js";import"./symbol-8u8v2_wE.js";import"./path-BBMZd4YL.js";import"./activeStyles-DMH_0hNp.js";import"./useAnimationId-Dc2-r9ta.js";import"./SetGraphicalItem-Dg7NWyxH.js";import"./useIsDotOffScreen-BE-p09pM.js";import"./zoomAnimationRegistry-CkEfY7eA.js";import"./ActiveShapeUtils-W58So4Bm.js";import"./Curve-D5VS5N5T.js";import"./step-CN2FWmKv.js";import"./useEffectiveDataKey-C0A5jIIW.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
