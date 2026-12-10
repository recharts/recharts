import{R as e}from"./iframe-DdNTVySf.js";import{R as s}from"./zIndexSlice-B75EmlFU.js";import{C as p}from"./ComposedChart-DABe_sxy.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-C53sZhb4.js";import{X as d}from"./XAxis-CC_E6ZTb.js";import{Y as l}from"./YAxis-CCONlRzD.js";import{R as h}from"./ReferenceArea-DizL-F9e.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWh86op4.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-vaxQUMJJ.js";import"./index-BZt-x17V.js";import"./index-ChwFoEmJ.js";import"./RechartsWrapper-DDcnYx5T.js";import"./axisSelectors-DWS6TQ7j.js";import"./polarAxisSelectors-nyF1VozD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnapfXhe.js";import"./index-Bg9H7kj0.js";import"./renderedTicksSlice-BCUQiGlZ.js";import"./index-or_NA0NR.js";import"./fillDefinitions-Cqc1Y-sB.js";import"./CartesianChart-B7LcaA2Z.js";import"./chartDataContext-DHAEZ5am.js";import"./CategoricalChart-j-CZBfiB.js";import"./CartesianAxis-YapXOHVW.js";import"./tags-1ets24TJ.js";import"./Layer-CJYG2dm4.js";import"./Text-B4QiGuBt.js";import"./ZIndexLayer-D-YL8Oac.js";import"./Label-dP-Z6EDH.js";import"./types--KO_cG4f.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-CjQqSfqD.js";import"./useAnimationId-CWtjqqtC.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
