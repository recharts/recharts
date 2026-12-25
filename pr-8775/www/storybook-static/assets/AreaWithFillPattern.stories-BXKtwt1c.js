import{R as t}from"./iframe-Dzf52GVN.js";import{R as p}from"./zIndexSlice-lLuRlu91.js";import{C as m}from"./ComposedChart-BvtooVe-.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CN5G--w0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cq8M0Ffl.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-EDx42SXt.js";import"./index-CE_sjjsF.js";import"./index-CxnY4Zdg.js";import"./RechartsWrapper-DRPKwCAa.js";import"./axisSelectors-DLniweCX.js";import"./polarAxisSelectors-CEdLnJR3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DYQLgf80.js";import"./index-C8-afU5-.js";import"./renderedTicksSlice-CUXYRhsW.js";import"./index-CQ5oJLq8.js";import"./fillDefinitions-BNV8DS9A.js";import"./CartesianChart-DgrawDI0.js";import"./chartDataContext-BEBH-4v1.js";import"./CategoricalChart-UmFJkTst.js";import"./once-Cymp7K-m.js";import"./Layer-ZlAxxRLA.js";import"./dataEntryStyles-4qKKZxrR.js";import"./Label-BpYgSszX.js";import"./Text-BnjCLxAy.js";import"./ZIndexLayer-DvUVfLYb.js";import"./ActivePoints-Dil6A8K0.js";import"./Dot-CAlP-FoQ.js";import"./types-BWBClRGB.js";import"./Symbols-DCbi5xyg.js";import"./symbol-By3DRZVP.js";import"./path-BBMZd4YL.js";import"./activeStyles-B8t27We2.js";import"./useAnimationId-27axDCfs.js";import"./SetGraphicalItem-BdLFw4GC.js";import"./useIsDotOffScreen-rR4CbD0b.js";import"./ActiveShapeUtils-BZcDmbQ7.js";import"./Curve-DEbTOiio.js";import"./step-L-8ARYbS.js";import"./useEffectiveDataKey-DcRq34iR.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
