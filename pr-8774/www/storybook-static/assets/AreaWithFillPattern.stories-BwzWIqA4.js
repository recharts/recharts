import{R as t}from"./iframe-B1GEy8LO.js";import{R as p}from"./zIndexSlice-DMs_egzU.js";import{C as m}from"./ComposedChart-CdAHLb8-.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CmnFaJP-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHJYzkYC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D5zmdqBX.js";import"./index-DG29mQpB.js";import"./index-C-wc5kZe.js";import"./RechartsWrapper-GvrVyg8T.js";import"./axisSelectors-CwJ2V8Lg.js";import"./polarAxisSelectors-BXobOe4k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BG9IN9RN.js";import"./index-C1XdGmB1.js";import"./renderedTicksSlice-pc9PGHSK.js";import"./index-DhPJic6S.js";import"./fillDefinitions-BS8yEFRs.js";import"./CartesianChart-lMt2xerB.js";import"./chartDataContext-B5cGRl9E.js";import"./CategoricalChart-CuB5bLZy.js";import"./once-Cymp7K-m.js";import"./Layer-B_6w2QdE.js";import"./dataEntryStyles-NX5WLjqA.js";import"./Label-DDIn_x__.js";import"./Text-pZEe5Gvt.js";import"./ZIndexLayer-DDDX7Xyh.js";import"./ActivePoints-D4ikAvxB.js";import"./Dot-ClaSiCL7.js";import"./types-Bf7_w6vB.js";import"./Symbols-D0PCVm2V.js";import"./symbol-Bl5Pdrm_.js";import"./path-BBMZd4YL.js";import"./activeStyles-DiZ59SwP.js";import"./useAnimationId-BOz-ec0D.js";import"./SetGraphicalItem-DeB2VrGf.js";import"./useIsDotOffScreen-D1VO5dTs.js";import"./zoomAnimationRegistry-CvSJ8A2c.js";import"./ActiveShapeUtils-B2qmIpii.js";import"./Curve-BZQ11izg.js";import"./step-C21CcBBw.js";import"./useEffectiveDataKey-BlgKINjO.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
