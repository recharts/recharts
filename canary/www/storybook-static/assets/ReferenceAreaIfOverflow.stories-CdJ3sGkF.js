import{R as e}from"./iframe-C-bNTJb_.js";import{R as p}from"./zIndexSlice-B3QcMM-U.js";import{C as s}from"./ComposedChart-B_mkuoIp.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-BsA_GOBS.js";import{X as d}from"./XAxis-3PFYtnJX.js";import{Y as l}from"./YAxis-Bjyh0ZOb.js";import{R as h}from"./ReferenceArea-Dc81HIYl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-_JER9_WA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtzSQoGF.js";import"./index-B4EV1eBQ.js";import"./index-CWahilfr.js";import"./RechartsWrapper-ARHBHcMX.js";import"./axisSelectors-BJUo48UY.js";import"./viewport-BX7yO4v7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DKi8ZzbQ.js";import"./index-Cu-DplkF.js";import"./renderedTicksSlice-DmfWLdwW.js";import"./index-DKfKR_mK.js";import"./fillDefinitions-C7OkfzwG.js";import"./CartesianChart-DPW9DtNS.js";import"./chartDataContext-BbRnKuSe.js";import"./CategoricalChart-2o0PlwT9.js";import"./getTicks-pAml5WF0.js";import"./Text-Bhx6oVia.js";import"./ZIndexLayer-BjKTEZqH.js";import"./CartesianAxis-Du9jsM01.js";import"./tags-1ets24TJ.js";import"./Layer-CmNsdTwn.js";import"./Label-CxyoatoI.js";import"./types-DleaUNwu.js";import"./zoomAnimationRegistry-BMjJaKYb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-37EAL-u5.js";import"./useAnimationId-DtzLRJfG.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:o,within:x}=__STORYBOOK_MODULE_TEST__,oe={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(p,{width:"100%",height:500},e.createElement(s,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);o(await r("1900")).toBeInTheDocument(),o(await r("-950")).toBeInTheDocument()}},ne=["IfOverflow"];var n,a,i;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,ne as __namedExportsOrder,oe as default};
