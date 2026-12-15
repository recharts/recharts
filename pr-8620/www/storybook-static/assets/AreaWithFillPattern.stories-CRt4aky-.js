import{R as t}from"./iframe-finb0C64.js";import{R as p}from"./zIndexSlice-g17G9gGT.js";import{C as m}from"./ComposedChart-B5pe5yu5.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DAcrp4sC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFgp_Nap.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DoRbuGj5.js";import"./index-D_0tqc6R.js";import"./index-C2BLdOdB.js";import"./RechartsWrapper-D-QAm0pR.js";import"./axisSelectors-BVdAUqxt.js";import"./polarAxisSelectors-CJ1aCWbG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Brh72gNC.js";import"./index-BFzfPe1c.js";import"./renderedTicksSlice-DVFbmNT3.js";import"./index-CaorkVnr.js";import"./fillDefinitions-oC3mF3oC.js";import"./CartesianChart-BrbHf0mO.js";import"./chartDataContext-CHaCW8cf.js";import"./CategoricalChart-CjY97ClO.js";import"./getRadiusAndStrokeWidthFromDot-D4sHssYR.js";import"./Layer-BuLtd0us.js";import"./dataEntryStyles-i3SYKKd5.js";import"./Label-S0esl-eT.js";import"./Text-JtqocICX.js";import"./ZIndexLayer-TM1Moemm.js";import"./ActivePoints-u4vxl-MH.js";import"./Dot-CYasr-Zo.js";import"./types-WBVlN097.js";import"./activeStyles-6mZIiDES.js";import"./useAnimationId-C6voHSk8.js";import"./Symbols-BDogStaO.js";import"./symbol-cr8gOnPa.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Cvt9OnVn.js";import"./ActiveShapeUtils-Dck-5eub.js";import"./Curve-Bbt8DpEQ.js";import"./step-CKca6jBw.js";import"./useEffectiveDataKey-BwK33_6N.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
