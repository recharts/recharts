import{R as e}from"./iframe-f0HxxrqW.js";import{R as s}from"./zIndexSlice-BTVUmKeU.js";import{C as p}from"./ComposedChart-CnqasBxY.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-DSikvjle.js";import{X as d}from"./XAxis-Dq8TLvDM.js";import{Y as l}from"./YAxis-Ce5ytj1W.js";import{R as h}from"./ReferenceArea-CQ-mrQlV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRr6-teP.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D2Xbvp-V.js";import"./index-DrNcpe6Q.js";import"./index-B8Lg6NNm.js";import"./RechartsWrapper-5XSQkfl4.js";import"./axisSelectors-BUtUTV9K.js";import"./polarAxisSelectors-BKJl6NwQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BNyhd-wt.js";import"./index-CWyAWiiY.js";import"./index-BP74Nn7S.js";import"./renderedTicksSlice-CEljSRD4.js";import"./index-BwChqF0G.js";import"./fillDefinitions-BAy4h8v8.js";import"./CartesianChart-DxWP8pZj.js";import"./chartDataContext-DRjEOACc.js";import"./CategoricalChart-6BHWZPJt.js";import"./CartesianAxis-Dkr9O1Oy.js";import"./Layer-CwPlipjg.js";import"./Text-xeMH39xZ.js";import"./ZIndexLayer-BXLg0_J2.js";import"./Label-pbaHi5f-.js";import"./types-BKUbPqL9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle-CIopvz9H.js";import"./useAnimationId-DQWnEbjO.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
