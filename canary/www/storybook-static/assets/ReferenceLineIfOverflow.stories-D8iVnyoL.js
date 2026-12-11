import{R as e}from"./iframe-ZTG7ap6n.js";import{R as a}from"./zIndexSlice-BssF6Gob.js";import{C as p}from"./ComposedChart-qjHcsaec.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CoyLrBHQ.js";import{X as f}from"./XAxis-B4AFT88x.js";import{Y as l}from"./YAxis-CJGq3p4M.js";import{L as d}from"./Line-BcRxdV7-.js";import{R as h}from"./ReferenceLine-Bnpv71_0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JYWrMGEv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RZJtF3TN.js";import"./index-DLufCLUO.js";import"./index-CEAUz9EW.js";import"./RechartsWrapper-CCyE-Kce.js";import"./axisSelectors-BN_YjZJc.js";import"./polarAxisSelectors-BYGASpwF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BA6iOq-6.js";import"./index-CdzbMHYg.js";import"./renderedTicksSlice-CTmc1A8J.js";import"./index-CK8RYgqQ.js";import"./fillDefinitions-hRAMu3Kw.js";import"./CartesianChart-vv4_9jbw.js";import"./chartDataContext-DQr541se.js";import"./CategoricalChart-CVjMb7Bk.js";import"./CartesianAxis-DOYTs9_U.js";import"./tags-1ets24TJ.js";import"./Layer-hwCODUu4.js";import"./Text-CG0LXfsh.js";import"./ZIndexLayer-DGzcFmx5.js";import"./Label-CB9Rl9MT.js";import"./types-TnVxg3ou.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DkU5eemH.js";import"./Curve-Dry5U0vR.js";import"./step-CDYtnyIC.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CdBnyWtP.js";import"./dataEntryStyles-B80Jugb1.js";import"./ActivePoints-DFRGKqZm.js";import"./Dot-Cod5GJXJ.js";import"./activeStyles-CPT5cIRD.js";import"./Symbols-MHhATWkf.js";import"./symbol-DssWsUDU.js";import"./ErrorBarContext-CAPKajp4.js";import"./SetGraphicalItem-CBkNWGyy.js";import"./ActiveShapeUtils-DZMg2xLd.js";import"./useEffectiveDataKey-CHp3vEbs.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
