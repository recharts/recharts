import{R as r}from"./iframe-CZ5xiJ6q.js";import{R as c}from"./zIndexSlice-C3eGtfxx.js";import{C as d}from"./ComposedChart-AsuZJk-f.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BdasxjQm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BLnI4okZ.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-BHFXMNUl.js";import"./index-DIFZssaW.js";import"./index-DU5DqQLf.js";import"./RechartsWrapper-CKtuQdxz.js";import"./axisSelectors-j_EVqmfd.js";import"./polarAxisSelectors-BpGi8N47.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DPNDjl_2.js";import"./index-CDdbeiXF.js";import"./renderedTicksSlice-Dqv5FLuD.js";import"./index-BUAGe03l.js";import"./fillDefinitions-DZsTLDIW.js";import"./CartesianChart-D2s_iE6p.js";import"./chartDataContext-o41BzgSr.js";import"./CategoricalChart--0jE4Mck.js";import"./getRadiusAndStrokeWidthFromDot-CsELyo9y.js";import"./Layer-BxU8y9n8.js";import"./dataEntryStyles-BOmhksy-.js";import"./Label-CPys_uBI.js";import"./Text-Dj56mS2F.js";import"./ZIndexLayer-BDETzVAN.js";import"./ActivePoints-B9n8DwM-.js";import"./Dot-6N7PbPQ_.js";import"./types-RlU8NY48.js";import"./activeStyles-DHSbA_rm.js";import"./useAnimationId-_8_cCcUM.js";import"./Symbols--w_kSC-m.js";import"./symbol-DRvJpH-E.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CsraHITA.js";import"./ActiveShapeUtils-CA9-QFn5.js";import"./Curve-rJfCPYJO.js";import"./step-BCs0ZWKx.js";import"./useEffectiveDataKey-DF3aCD_X.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
