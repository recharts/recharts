import{R as r}from"./iframe-4f-HFhlM.js";import{R as c}from"./zIndexSlice-drPmQnrg.js";import{C as d}from"./ComposedChart-BLS2Aus0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BJXVsPsB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DacfeUZu.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BsJcpSxt.js";import"./index-CeGp_-pT.js";import"./index-DX-ld6XH.js";import"./RechartsWrapper-u5kpO-su.js";import"./axisSelectors-DmtGRrY-.js";import"./polarAxisSelectors-QV0CrjkS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VGCAuFiR.js";import"./index-93QH3YGy.js";import"./renderedTicksSlice-DtNMbEC3.js";import"./index-CksMd-09.js";import"./fillDefinitions-B1tpgbHE.js";import"./CartesianChart-BsiS_Jj5.js";import"./chartDataContext-C19MtRPO.js";import"./CategoricalChart-Drz8Ce9c.js";import"./getRadiusAndStrokeWidthFromDot-DCMaNEYD.js";import"./Layer-D_1A07Nk.js";import"./dataEntryStyles-DYKNxdkM.js";import"./Label-BiFEraMA.js";import"./Text-D71TzYZQ.js";import"./ZIndexLayer-D-TJMJ-r.js";import"./ActivePoints-DPb5-0ob.js";import"./Dot-BerVss0g.js";import"./types-B5wgVtcJ.js";import"./activeStyles-D2t55v_i.js";import"./useAnimationId-DZpUzi2C.js";import"./Symbols-DXj4VI75.js";import"./symbol-joxTVR-o.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DII3n6sf.js";import"./ActiveShapeUtils-BsghpWA3.js";import"./Curve-2kKnA95A.js";import"./step-B4oZuCXq.js";import"./useEffectiveDataKey-DEsdYQ8Y.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
