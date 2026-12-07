import{R as e}from"./iframe-BVdCKZku.js";import{R as m}from"./zIndexSlice-CO_nUGIK.js";import{C as s}from"./ComposedChart-Br3ZJgm_.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B9GMI0p2.js";import{X as f}from"./XAxis-BQYu94fT.js";import{Y as l}from"./YAxis-C7kcKkvu.js";import{R as d}from"./ReferenceDot-CY0iNkPC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfkkG09j.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bb6Ef8LR.js";import"./index-DYdmZDxk.js";import"./index-yKtNWIn0.js";import"./RechartsWrapper-BUovC0-P.js";import"./axisSelectors-Z4cUWYO0.js";import"./polarAxisSelectors-BUFR-vLK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqgpFQsL.js";import"./index-Crdy0MWb.js";import"./index-DKIp_5IQ.js";import"./renderedTicksSlice-DiBQlYUc.js";import"./index-D_uLUPvZ.js";import"./fillDefinitions-Dx6wMrnC.js";import"./CartesianChart-DmCkMRy0.js";import"./chartDataContext-Bd8LXhAI.js";import"./CategoricalChart-BESKUr_9.js";import"./CartesianAxis-OccumB9-.js";import"./Layer-DHDG8iMv.js";import"./Text-BiT9ta0t.js";import"./ZIndexLayer-BZxW5GlQ.js";import"./Label-8YutG7Ne.js";import"./types-DuXLGCKG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-CPVm8YRx.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
