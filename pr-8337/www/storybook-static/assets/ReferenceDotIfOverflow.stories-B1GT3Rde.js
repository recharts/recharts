import{R as e}from"./iframe-DH3RJcHd.js";import{R as m}from"./zIndexSlice-CG27LI3b.js";import{C as s}from"./ComposedChart-41yysdlf.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bp91CBYz.js";import{X as f}from"./XAxis-BVRlEKwL.js";import{Y as l}from"./YAxis-BQTpFtN5.js";import{R as d}from"./ReferenceDot-nqhrNhNS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dal177Zv.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DbIt4ahr.js";import"./index-BnkHnNQ8.js";import"./index-BXYaPA1-.js";import"./RechartsWrapper-BjTM2veI.js";import"./axisSelectors-C7ljRB99.js";import"./polarAxisSelectors-BBz2k2LV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Ddbi3Gz0.js";import"./index-BEshHnD8.js";import"./index-Ce9M9HA9.js";import"./renderedTicksSlice-Dscrx8Mj.js";import"./index-Cs7MR0m0.js";import"./fillDefinitions-m4wFbHsR.js";import"./CartesianChart-HDfUEmai.js";import"./chartDataContext-CkQE2VBQ.js";import"./CategoricalChart-BVtkoOaw.js";import"./CartesianAxis-VD4BSmY1.js";import"./Layer-DDIEv7eb.js";import"./Text-a0WSZrfg.js";import"./ZIndexLayer-D_1ArbH6.js";import"./Label-BvpaV5nM.js";import"./types-DLLJ5ijs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-D7Lu_nKv.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
