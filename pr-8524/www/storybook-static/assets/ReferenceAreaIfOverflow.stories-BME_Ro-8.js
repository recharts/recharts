import{R as e}from"./iframe-ieYBWTn6.js";import{R as s}from"./zIndexSlice-pqhXpRLi.js";import{C as p}from"./ComposedChart-BTbKSRWG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Bk3ssLCt.js";import{X as d}from"./XAxis-DDZAAiAX.js";import{Y as l}from"./YAxis-JC0oKklN.js";import{R as h}from"./ReferenceArea-C3dKq37-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCmnxFMc.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CHCdqMSX.js";import"./index-A8M7zU8Q.js";import"./index-ByBvgXaf.js";import"./RechartsWrapper-DbX1ILWm.js";import"./axisSelectors-8_m_deUC.js";import"./polarAxisSelectors-DutgliCu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEYZTl1e.js";import"./index-CboyX24T.js";import"./renderedTicksSlice-CXsOVUZ5.js";import"./index-hiAskVMN.js";import"./fillDefinitions-B0Rbvc-a.js";import"./CartesianChart-DPlMYqeS.js";import"./chartDataContext-6dY60kkl.js";import"./CategoricalChart-D_oCqT60.js";import"./CartesianAxis-CFOhqtP9.js";import"./Layer-D314bt9I.js";import"./Text-CpKDO70S.js";import"./ZIndexLayer-DIeNs9T1.js";import"./Label-CaXWeTAD.js";import"./types-BbIMOpzU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./Rectangle-DLdCQozY.js";import"./useAnimationId-StBRDMOK.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
