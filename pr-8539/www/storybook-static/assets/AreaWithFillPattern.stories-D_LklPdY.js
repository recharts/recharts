import{R as t}from"./iframe-kr0LkBgU.js";import{R as p}from"./zIndexSlice-i2i9rpVo.js";import{C as m}from"./ComposedChart-BYlnYXuN.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CS7a3oXU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Buqalxji.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D1t5hLeq.js";import"./index-DqvUgKFb.js";import"./index-CPMl80wu.js";import"./RechartsWrapper-U9wU2JCE.js";import"./axisSelectors-3phwB3pN.js";import"./polarAxisSelectors-DUvrwbdR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DkEbRUA_.js";import"./index-Cg7BdCv_.js";import"./renderedTicksSlice-By2_kCZt.js";import"./index-BR2kXp1w.js";import"./fillDefinitions-DA3rzRtw.js";import"./CartesianChart-Bm5qi5qr.js";import"./chartDataContext-CpfY5xRc.js";import"./CategoricalChart-9bIOSGhK.js";import"./getRadiusAndStrokeWidthFromDot-CqZ1V_fy.js";import"./Layer-CELZ4qB5.js";import"./dataEntryStyles-D6MWseci.js";import"./Label-BCvaCb_C.js";import"./Text-ghtRXVrh.js";import"./ZIndexLayer-MnlitPsG.js";import"./ActivePoints-BP5TUMDX.js";import"./Dot-yny0zXsh.js";import"./types-BC5h4g4S.js";import"./activeStyles-DhcrpzI1.js";import"./useAnimationId-CfqiN5Uy.js";import"./Symbols-B7yaX---.js";import"./symbol-m1LW3Z4S.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CJTbqdeI.js";import"./ActiveShapeUtils-CJmg0nVs.js";import"./Curve-B3MWm83w.js";import"./step-SwE7ly3E.js";import"./useEffectiveDataKey-DcCHiSsy.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
