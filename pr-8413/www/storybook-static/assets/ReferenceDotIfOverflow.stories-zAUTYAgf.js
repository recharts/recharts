import{R as e}from"./iframe-D86DSFa0.js";import{R as m}from"./zIndexSlice-Bi_5Q9V4.js";import{C as s}from"./ComposedChart-Ut9SJpHj.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BmqcB35W.js";import{X as f}from"./XAxis-9kwfybrU.js";import{Y as l}from"./YAxis-Ba73BEnW.js";import{R as d}from"./ReferenceDot-Dm-usJjF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeazGsh6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSOC9e6R.js";import"./index-Cvkfmaj_.js";import"./index-DIWn_zOG.js";import"./RechartsWrapper-Cym01yBA.js";import"./axisSelectors-p2xcA1Ga.js";import"./polarAxisSelectors-B0TdnTKd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqXZpYe_.js";import"./index-BU_JA29Z.js";import"./index-8xcJURoH.js";import"./renderedTicksSlice-BMXnVD3x.js";import"./index-DygdOtDc.js";import"./fillDefinitions-Cv9mLmmd.js";import"./CartesianChart-BONtJ_9u.js";import"./chartDataContext-McfY2F44.js";import"./CategoricalChart-CdRw7ryJ.js";import"./CartesianAxis-DQFRjeme.js";import"./Layer-1kaqjogI.js";import"./Text--hbsldAf.js";import"./ZIndexLayer-uV1gIwWi.js";import"./Label-BSAxfA9Z.js";import"./types-Cvqn9sqO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-CZLkqmxg.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
