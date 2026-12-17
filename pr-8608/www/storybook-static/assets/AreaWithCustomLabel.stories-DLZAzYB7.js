import{R as r}from"./iframe-l25xA_-Q.js";import{R as c}from"./zIndexSlice-DJs9DZNb.js";import{C as d}from"./ComposedChart-DEOu3Kx8.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D1YWQk0w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9ppjGXT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B-ty8LzY.js";import"./index-B63a9zC6.js";import"./index-Dkz29XxM.js";import"./RechartsWrapper-RLsDUIUB.js";import"./axisSelectors-BdX5h_6K.js";import"./polarAxisSelectors-CRl2OgMo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D_VKHUi1.js";import"./index-CdaL8ncn.js";import"./renderedTicksSlice-1SMqkP4B.js";import"./index-BrmzQ4Qj.js";import"./fillDefinitions-BMX_xVYv.js";import"./CartesianChart-D71nIOnh.js";import"./chartDataContext-DysbXwxM.js";import"./CategoricalChart-BKySSQmv.js";import"./getMaxDotSize-CErGnpfH.js";import"./dataEntryStyles-D-IcUvbx.js";import"./Label-B2JfdqQ4.js";import"./Text-B7Zh-jnW.js";import"./ZIndexLayer-Brg8baS6.js";import"./Layer-BTKKQllw.js";import"./ActivePoints-BiFcNyj_.js";import"./Dot-a6E9kAbn.js";import"./types-DGciVoIG.js";import"./activeStyles-CCbPGDhH.js";import"./useAnimationId-C9cVYVIX.js";import"./Symbols-L8HsEYFO.js";import"./symbol-DAvGlOoB.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BZEiu7l3.js";import"./ActiveShapeUtils-CkepyH_t.js";import"./Curve-5ulxLA78.js";import"./step-DWP2FplN.js";import"./useEffectiveDataKey-DSz1yUNk.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
