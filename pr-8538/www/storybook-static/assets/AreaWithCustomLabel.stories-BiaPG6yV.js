import{R as r}from"./iframe-B3LSQdpQ.js";import{R as c}from"./zIndexSlice-CK00FNt_.js";import{C as d}from"./ComposedChart-BSb2XBCz.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-COIFylaC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dSUr9fDv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Fp8_sSco.js";import"./index-DL9ZzExH.js";import"./index-BVl9XFz5.js";import"./RechartsWrapper-DtkpZqot.js";import"./axisSelectors-B20kRv58.js";import"./polarAxisSelectors-CJsdd9_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DcTR9D5U.js";import"./index-BiUQOF8R.js";import"./renderedTicksSlice-Bu2khvFw.js";import"./index-DsFs3qvB.js";import"./fillDefinitions-BdMykd36.js";import"./CartesianChart-DiRudRrk.js";import"./chartDataContext-sf_rSMMK.js";import"./CategoricalChart-U6sFsHXS.js";import"./getRadiusAndStrokeWidthFromDot-DLwB2XSh.js";import"./Layer-CJiz9fOk.js";import"./dataEntryStyles-CNcvic2-.js";import"./Label-De9GLug1.js";import"./Text-BJTf-9vI.js";import"./ZIndexLayer-BkJGoYEE.js";import"./ActivePoints-DQAL8kxY.js";import"./Dot-Du0mU9It.js";import"./types-D-ZaPEur.js";import"./activeStyles-CffjBx2s.js";import"./useAnimationId-C7GtEVaV.js";import"./Symbols-BT6ISPBJ.js";import"./symbol-Ccc2thfI.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CUIy5IUX.js";import"./ActiveShapeUtils-CkiS4m_7.js";import"./Curve-CQBXLcXg.js";import"./step-54LS-tX-.js";import"./useEffectiveDataKey-D5ADmrQN.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
