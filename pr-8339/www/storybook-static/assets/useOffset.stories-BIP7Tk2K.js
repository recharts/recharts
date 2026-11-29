import{R as t}from"./iframe-3Il-6EKV.js";import{y as p}from"./RechartsWrapper-s6Vs5Xpk.js";import{R as a}from"./zIndexSlice-R2GrKf5v.js";import{C as n}from"./ComposedChart-CxhFHeqT.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-C5lsXyt_.js";import{X as d}from"./XAxis-DmILM4Ke.js";import{Y as h}from"./YAxis-DZOjuUN1.js";import{L as g}from"./Legend-CXTpRX7V.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DWr6cYN1.js";import"./get-CjriyByo.js";import"./axisSelectors-DCnWkJVk.js";import"./redux-toolkit.esm-Dgg6qtSz.js";import"./index-BVF0kXHx.js";import"./index-1nXePcyN.js";import"./polarAxisSelectors-fwlxABjh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BAKTnjax.js";import"./index-ci5i4wie.js";import"./index-WxTRzxAc.js";import"./renderedTicksSlice-CNgYWrGR.js";import"./index-COioUcWp.js";import"./fillDefinitions-DSzXNzWY.js";import"./CartesianChart-DX5gv-no.js";import"./chartDataContext-CqchZXTT.js";import"./CategoricalChart-DYbGd5bt.js";import"./getRadiusAndStrokeWidthFromDot-DfVwrxvI.js";import"./Layer-Dxbn270H.js";import"./Curve-BCv1reWL.js";import"./types-BeYmPwAQ.js";import"./step-DGQmTggn.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Ys591qFx.js";import"./Label-BleBNECW.js";import"./Text-DypPSdGW.js";import"./ZIndexLayer-DbqtyGyr.js";import"./ActivePoints-CsIXbrkR.js";import"./Dot-BiGnivZU.js";import"./activeStyles-CnXixr5S.js";import"./useAnimationId-C9nBTiBH.js";import"./Symbols-BEmpWtmF.js";import"./symbol-jiS3uqEh.js";import"./ErrorBarContext-DOK4A7u1.js";import"./SetGraphicalItem-B3UvekQK.js";import"./ActiveShapeUtils-DMxtnaFo.js";import"./useEffectiveDataKey-C0cx-fvf.js";import"./CartesianAxis-D5Q1qJ6n.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BTRW8uzr.js";import"./uniqBy-BaC169Ne.js";import"./iteratee-BXEZbglb.js";import"./isArguments-yB-y1yaH.js";const ct={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},lt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'useOffset',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,lt as __namedExportsOrder,ct as default};
