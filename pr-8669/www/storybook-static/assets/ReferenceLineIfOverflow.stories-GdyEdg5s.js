import{R as e}from"./iframe-onB1np7J.js";import{R as a}from"./zIndexSlice-5Gas_rI7.js";import{C as p}from"./ComposedChart-eZTnVsyF.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D7wP3rGn.js";import{X as f}from"./XAxis-Cw5gMa2X.js";import{Y as l}from"./YAxis-BSFeRNC-.js";import{L as d}from"./Line-WeM-2-so.js";import{R as h}from"./ReferenceLine-C8eOO4fQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPuRLb2Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-IW2FJQ1j.js";import"./index-BC5TVvnJ.js";import"./index-Cgudwudw.js";import"./RechartsWrapper-DyLMcEh3.js";import"./axisSelectors-BmXKXKG_.js";import"./polarAxisSelectors-xGnkqyer.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B1g8FNOV.js";import"./index-DK7-Y6bH.js";import"./renderedTicksSlice-DgWCjD8S.js";import"./index-BRABWzEp.js";import"./fillDefinitions-BxM3uN7u.js";import"./CartesianChart-DFSswSdA.js";import"./chartDataContext-DaJC_VaS.js";import"./CategoricalChart-BdRHBa4I.js";import"./CartesianAxis-EXZWBAS8.js";import"./tags-1ets24TJ.js";import"./Layer-CUsu_2j9.js";import"./Text-Bq8E0Pil.js";import"./ZIndexLayer-C4AfchXU.js";import"./Label-Cfnk2W3H.js";import"./types-BRTHR7SU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-BWTuErRR.js";import"./dataEntryStyles-BONXU8AP.js";import"./Curve-C2mc5coF.js";import"./step-Ca_rmgF4.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BIRH074a.js";import"./ActivePoints-C9Deswt3.js";import"./Dot-BO3VEWdU.js";import"./Symbols-B9nB6fAR.js";import"./symbol-D8MdEfaS.js";import"./activeStyles-WHgACugh.js";import"./ErrorBarContext-Fzl2_tWS.js";import"./SetGraphicalItem-BEelELEg.js";import"./ActiveShapeUtils-CASSF5Ub.js";import"./useEffectiveDataKey-Dbce5Dam.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
