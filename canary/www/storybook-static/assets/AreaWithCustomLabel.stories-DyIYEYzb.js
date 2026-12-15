import{R as r}from"./iframe-BTWM0r_p.js";import{R as c}from"./zIndexSlice-FSdM67Ux.js";import{C as d}from"./ComposedChart-mcYjLOXN.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-dyPjtYLr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DJ4tBTvo.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-x2YliAKT.js";import"./index-C2S4w8Fo.js";import"./index-DUGvZHlg.js";import"./RechartsWrapper-CeZjsZoE.js";import"./axisSelectors-CFNlounj.js";import"./polarAxisSelectors-wgyznfuR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-uPU_PezM.js";import"./index-TGLGKr_s.js";import"./renderedTicksSlice-sDHLpR70.js";import"./index-CN9S2EXu.js";import"./fillDefinitions-D0F6uwJH.js";import"./CartesianChart-B2arQoUs.js";import"./chartDataContext-QCP4ZWYq.js";import"./CategoricalChart-DPszxidx.js";import"./getRadiusAndStrokeWidthFromDot-BIDZJId0.js";import"./Layer-BiarzgQN.js";import"./dataEntryStyles-VIjggxo6.js";import"./Label-hpJXxN3O.js";import"./Text-BGRKIhZS.js";import"./ZIndexLayer-B0NLziHC.js";import"./ActivePoints-C8o-0mZT.js";import"./Dot-DvV3tDpn.js";import"./types-DgKGlQQU.js";import"./activeStyles-D4GeFPsi.js";import"./useAnimationId-DZ5LZHI_.js";import"./Symbols-5C7_4E5H.js";import"./symbol-C9BRjl__.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-YpwPTPQ8.js";import"./ActiveShapeUtils-CF3mgZmu.js";import"./Curve-7mh0UNhW.js";import"./step-DsWExjLx.js";import"./useEffectiveDataKey-BZSZ9s_y.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
