import{R as e}from"./iframe-BETZ-4D7.js";import{R as m}from"./zIndexSlice-BOeEsBnV.js";import{C as s}from"./ComposedChart-UvkZD9Dp.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CYMoG3a-.js";import{X as f}from"./XAxis-BTWvYAqE.js";import{Y as l}from"./YAxis-jq8bb0Db.js";import{R as d}from"./ReferenceDot-B3zWqRzv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqedlNHT.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Cd7PqgS1.js";import"./index-DaRVNCLt.js";import"./index-RT45CNzV.js";import"./RechartsWrapper-Cjcenyeu.js";import"./axisSelectors-Boajpc54.js";import"./polarAxisSelectors-C8XZUEjR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-g4so6C3-.js";import"./index-CBBoO21h.js";import"./index-BKRWBsbj.js";import"./renderedTicksSlice-BcBUcGqA.js";import"./index-CWRBidZ4.js";import"./fillDefinitions-BdxUoody.js";import"./CartesianChart-CEUOVzVo.js";import"./chartDataContext-C9hBMRwd.js";import"./CategoricalChart-vVN2z9as.js";import"./CartesianAxis-ZWydlSpG.js";import"./Layer-C-T6VoOK.js";import"./Text-gQtP3sNl.js";import"./ZIndexLayer-C12PxuCQ.js";import"./Label-CftczS_2.js";import"./types-Bd0hww1r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-C2wwt_Jh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
