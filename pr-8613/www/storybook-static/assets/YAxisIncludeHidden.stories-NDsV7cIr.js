import{r as f,R as e}from"./iframe-907sNDU3.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Btq3stgF.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DTE8LQG9.js";import{C as k}from"./ComposedChart-BnyIQx48.js";import{X as K}from"./XAxis-CTiE_ZSR.js";import{L as v}from"./Legend-DojgxCke.js";import{B as a}from"./Bar-PqVsCNR_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQb9KGf3.js";import"./get-DkFe6FfX.js";import"./Label-9CNaZkAj.js";import"./Text-CnNhVp3y.js";import"./ZIndexLayer-CZq6WDEc.js";import"./index-BlWQy6yo.js";import"./index-CZU1cPyU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D3I2qHH8.js";import"./redux-toolkit.esm-sp_fJ8Ch.js";import"./axisSelectors-4tlX4jnB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BivoNhED.js";import"./tags-1ets24TJ.js";import"./Layer-DfzB-Kw2.js";import"./types-DsI446lN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-lkVVqiio.js";import"./index-DriHLeXy.js";import"./index-Cjw6Hrwz.js";import"./RechartsWrapper-aictW2A6.js";import"./index-V8yZtY5H.js";import"./fillDefinitions-DAC8CP0o.js";import"./CartesianChart-D5he_Zwi.js";import"./chartDataContext-CmnNcfq0.js";import"./CategoricalChart-DYhRUe23.js";import"./Symbols-C7BzPTwE.js";import"./symbol-CulpO1Q5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BKPioIpT.js";import"./Rectangle-S1VtU6V4.js";import"./useAnimationId-DFAIO_wb.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C1IId3bt.js";import"./tooltipContext-CZnRs8Hv.js";import"./ErrorBarContext-BTw0jOXC.js";import"./activeStyles-2pGNI3-Q.js";import"./SetGraphicalItem-CLALsfBx.js";import"./getZIndexFromUnknown-DzvXy7Cl.js";import"./useEffectiveDataKey-Df9Y4xW6.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
