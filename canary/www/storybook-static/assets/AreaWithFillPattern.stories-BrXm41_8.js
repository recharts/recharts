import{R as t}from"./iframe-CvO4KeTy.js";import{R as p}from"./zIndexSlice-BLPGZr3L.js";import{C as m}from"./ComposedChart-CRFrNJtv.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DjwHDvT9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DytOu62W.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BEijHpaz.js";import"./index-S7wRooJ4.js";import"./index-NTa-RnHb.js";import"./RechartsWrapper-Cjecp4az.js";import"./axisSelectors-F6U43QMH.js";import"./polarAxisSelectors-lMrzxL5e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D90D__fh.js";import"./index-BlBYqT_N.js";import"./renderedTicksSlice-C_bp24I8.js";import"./index-BaeC1_D6.js";import"./fillDefinitions-CEqi3W2d.js";import"./CartesianChart-BjbG9TI7.js";import"./chartDataContext-q2jXJMA5.js";import"./CategoricalChart-CkXlvuRW.js";import"./once-Cymp7K-m.js";import"./Layer-Bc6sTgOE.js";import"./dataEntryStyles-KlD2Pyyf.js";import"./Label-4x3ZemZx.js";import"./Text-BBA0JZkL.js";import"./ZIndexLayer-DTt6FV5o.js";import"./ActivePoints-DEMnp3s4.js";import"./Dot-B_Rv0csU.js";import"./types-BsUsy9HC.js";import"./Symbols-DNXq5-eg.js";import"./symbol-7LdyqS3p.js";import"./path-BBMZd4YL.js";import"./activeStyles-mCuXCc5R.js";import"./useAnimationId-BBpUTVSG.js";import"./SetGraphicalItem-BTGM4V8M.js";import"./useIsDotOffScreen-xytAkSUK.js";import"./ActiveShapeUtils-gDUi3Ura.js";import"./Curve-CCAS9Al8.js";import"./step-C_Zkz8Kk.js";import"./useEffectiveDataKey-6cy4j-u0.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
