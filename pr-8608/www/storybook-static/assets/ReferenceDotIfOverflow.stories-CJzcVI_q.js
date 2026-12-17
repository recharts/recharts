import{R as e}from"./iframe-ClfZGAGh.js";import{R as m}from"./zIndexSlice-DzENNL4S.js";import{C as s}from"./ComposedChart-C1nAIbT1.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DeR_jF7q.js";import{X as f}from"./XAxis-DCjGjlyK.js";import{Y as l}from"./YAxis-ia1be_9Y.js";import{R as d}from"./ReferenceDot-CUq-vGP4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DZoHM_QC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BylWotDw.js";import"./index--vDfkxhL.js";import"./index-BaLTIQJe.js";import"./RechartsWrapper-BPh3g9zC.js";import"./axisSelectors-D6JpzjkB.js";import"./polarAxisSelectors-DL9zz0kC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BsiJjJfG.js";import"./index-BSFR9wmR.js";import"./renderedTicksSlice-BLhop1xE.js";import"./index-Bm7DGHMG.js";import"./fillDefinitions-BVFAy2S9.js";import"./CartesianChart-CMrkHmmG.js";import"./chartDataContext-DbOyPIln.js";import"./CategoricalChart-D1bJuJK8.js";import"./CartesianAxis-DLsZwyxR.js";import"./tags-1ets24TJ.js";import"./Layer-D3LppnWB.js";import"./Text-QHAWJGml.js";import"./ZIndexLayer-B08esXM-.js";import"./Label-D_6lcXmE.js";import"./types-BFL--gMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-De6zQyGd.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
