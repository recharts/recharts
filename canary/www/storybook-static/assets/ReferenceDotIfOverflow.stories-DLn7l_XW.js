import{R as e}from"./iframe-nMiacrs8.js";import{R as m}from"./zIndexSlice-DmNif1nc.js";import{C as s}from"./ComposedChart-BUEH60D2.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Dzx7q-bh.js";import{X as f}from"./XAxis-CwvxB25c.js";import{Y as l}from"./YAxis-Dx_ICVhZ.js";import{R as d}from"./ReferenceDot-SNjxSWOD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DNqNggf1.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D_visZsY.js";import"./index-KWFbczgo.js";import"./index-BbFbRb-9.js";import"./RechartsWrapper-DBxIDg8D.js";import"./axisSelectors-DF6nGvTu.js";import"./polarAxisSelectors-BCN89SJz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D5zv6BWw.js";import"./index-CNiDvWDF.js";import"./index-rlJj8uS8.js";import"./renderedTicksSlice-7dIkrhnY.js";import"./index-Bt8EkSCk.js";import"./fillDefinitions-ClGQXH1I.js";import"./CartesianChart-DKDCiAj8.js";import"./chartDataContext-BN-foa7Q.js";import"./CategoricalChart-By-hhAZN.js";import"./CartesianAxis-CJN_j_W5.js";import"./Layer-COUlLs1Q.js";import"./Text-qNj986oQ.js";import"./ZIndexLayer-Cb9mrKBm.js";import"./Label-CysQ4fLE.js";import"./types-ByY2ZBHu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-CGlp1HwF.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
