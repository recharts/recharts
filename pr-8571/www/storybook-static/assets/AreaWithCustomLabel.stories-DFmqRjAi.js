import{R as r}from"./iframe-SOmUiS_4.js";import{R as c}from"./zIndexSlice-BoyOteJG.js";import{C as d}from"./ComposedChart-y10D9hUi.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BrFvkMYG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gFlQTkNy.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ds4wsl0w.js";import"./index-DetEJWCz.js";import"./index-BPx-Vy7G.js";import"./RechartsWrapper-DxnFAvVf.js";import"./axisSelectors-CGGrnvMa.js";import"./polarAxisSelectors-CopwLb-N.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cym-5_Gb.js";import"./index-FuBW7uLg.js";import"./renderedTicksSlice-Dn4KgAOW.js";import"./index-CM7OXALZ.js";import"./fillDefinitions-pWzq3syx.js";import"./CartesianChart-ubI02mge.js";import"./chartDataContext-tmGKq8EH.js";import"./CategoricalChart-DoewSmnD.js";import"./getRadiusAndStrokeWidthFromDot-CfMLbyye.js";import"./Layer-BKWUMVlc.js";import"./dataEntryStyles-Crwrn9Ud.js";import"./Label-B3_vIMp5.js";import"./Text-DjMren6O.js";import"./ZIndexLayer-Cu3ZyPxF.js";import"./ActivePoints-BgzPm35O.js";import"./Dot-D0Olz8pG.js";import"./types-XYJ6NqPi.js";import"./activeStyles-CXbHAgQl.js";import"./useAnimationId-Du-su0ej.js";import"./Symbols-gH688tk6.js";import"./symbol-Cgh6FoKl.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D88lw2-7.js";import"./ActiveShapeUtils-DF6NooOx.js";import"./Curve-BS_Rx8f2.js";import"./step-MY92uwM-.js";import"./useEffectiveDataKey-BosvItZ-.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
