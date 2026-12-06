import{R as e}from"./iframe-5CoN8A34.js";import{R as m}from"./zIndexSlice-rAdcHiXy.js";import{C as s}from"./ComposedChart-DfUHb-zz.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DU6x5Be_.js";import{X as f}from"./XAxis-BudfKtPl.js";import{Y as l}from"./YAxis-aead4dyC.js";import{R as d}from"./ReferenceDot-B6iI96GZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C0y73tnd.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BtUOW4NH.js";import"./index-DukwBf-s.js";import"./index-DzN_XNZe.js";import"./RechartsWrapper-BAQvzEdd.js";import"./axisSelectors-BxI3sw4y.js";import"./polarAxisSelectors-Cb5PEeel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B1hs_Le1.js";import"./index-D-7DRTLf.js";import"./index-CgRZEucr.js";import"./renderedTicksSlice-CJ2qgymk.js";import"./index-BkoLQ9_P.js";import"./fillDefinitions-B2xdz4bg.js";import"./CartesianChart-DSmaJO_l.js";import"./chartDataContext-BcnBDOtI.js";import"./CategoricalChart-DLUXYpbz.js";import"./CartesianAxis-P5gm4UvD.js";import"./Layer--Lr1n-hx.js";import"./Text-BkC2FEgC.js";import"./ZIndexLayer-CVBH85w6.js";import"./Label-C-ePgcmA.js";import"./types-ZCxtx5ku.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-DctCJqCV.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
