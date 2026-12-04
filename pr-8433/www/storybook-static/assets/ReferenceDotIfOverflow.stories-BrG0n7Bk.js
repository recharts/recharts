import{R as e}from"./iframe-DGK7ftz0.js";import{R as m}from"./zIndexSlice-Dz-dPokz.js";import{C as s}from"./ComposedChart-CFxz_cij.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DjJwliSg.js";import{X as f}from"./XAxis-CmRF6NLt.js";import{Y as l}from"./YAxis-lzmryVHz.js";import{R as d}from"./ReferenceDot-BKedW8Cg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-akUUVTvU.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-U3D2IsDH.js";import"./index-EgHmP0q7.js";import"./index-DYMfj0qp.js";import"./RechartsWrapper-1Ukjj6JU.js";import"./axisSelectors-CV1muoOR.js";import"./polarAxisSelectors-C0m5MCF0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3eHVvZ2.js";import"./index-C08Q30EB.js";import"./index-BNAwBu-h.js";import"./renderedTicksSlice-DPxUqE76.js";import"./index-P1d4iAqI.js";import"./fillDefinitions-DRPWsASc.js";import"./CartesianChart-ChAtQvw0.js";import"./chartDataContext-DgMb0i64.js";import"./CategoricalChart-3YRg5HVM.js";import"./CartesianAxis-Bf7Npq0d.js";import"./Layer-DHy9Vh_A.js";import"./Text-1Cmp6WqQ.js";import"./ZIndexLayer-ChM1w7wV.js";import"./Label-DFnkEgTG.js";import"./types-CrvBZoi4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-f0WKIG3t.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
