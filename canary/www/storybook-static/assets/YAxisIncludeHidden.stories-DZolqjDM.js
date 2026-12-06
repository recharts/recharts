import{r as f,R as e}from"./iframe-P4KFXABU.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-nPe1qvGz.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BXhKp_Ai.js";import{C as k}from"./ComposedChart-DqJsu2Az.js";import{X as K}from"./XAxis-D8SNrmJe.js";import{L as v}from"./Legend-FYAvZvCl.js";import{B as a}from"./Bar-CQgRQDiO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Crdbdo9h.js";import"./get-cmkoey9f.js";import"./Label-DFf3c-vi.js";import"./Text-DY177FJw.js";import"./ZIndexLayer-CjU9s5Xr.js";import"./index-CmkoR7Yc.js";import"./index-O6jbeajV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DnZpyA9f.js";import"./redux-toolkit.esm-9SsREWPw.js";import"./axisSelectors-BFvAv0q1.js";import"./diverging-CjLlI7hZ.js";import"./CartesianAxis-Brxha9vl.js";import"./Layer-1EpWe9ie.js";import"./types-BAdQdgLE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-RvU1PIZ8.js";import"./index-6HbXqLvn.js";import"./index-BHkoo-9_.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-_yCqroiB.js";import"./index-DlATTI91.js";import"./fillDefinitions-Beg8v_fb.js";import"./CartesianChart-Ds8I_08r.js";import"./chartDataContext-DKtHIiQW.js";import"./CategoricalChart-B1i_Zoj3.js";import"./Symbols-DM0zu1E3.js";import"./symbol-DyY9f8Ag.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B-EtvY5i.js";import"./uniqBy-v1dLxggi.js";import"./iteratee-7DQqZJl2.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CYmo1HFg.js";import"./Rectangle-mOnl9Qas.js";import"./useAnimationId-TVlUsCGS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-4GSwBK5N.js";import"./tooltipContext-DKSyHe4i.js";import"./ErrorBarContext-Cm-nBs0u.js";import"./activeStyles-B0Y4zwN8.js";import"./SetGraphicalItem-Gb8nOyAj.js";import"./getZIndexFromUnknown-BE59wx_5.js";import"./useEffectiveDataKey-wMwORz4a.js";import"./useZoomAwareAnimation-B7M_5HOt.js";import"./omit-jywvAdqw.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
