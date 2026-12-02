import{r as f,R as e}from"./iframe-B5gDZdJ6.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DbhgCXPt.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-De0UEb4i.js";import{C as k}from"./ComposedChart-BnIIfWcD.js";import{X as K}from"./XAxis-D9c6FkaK.js";import{L as v}from"./Legend-BiOJGdMB.js";import{B as a}from"./Bar-BgVsRAMQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JGlHDO4Q.js";import"./get-cmkoey9f.js";import"./Label-CvS1scfC.js";import"./Text-CHmMZPD5.js";import"./ZIndexLayer-D4cNCNlC.js";import"./index-Cvl1rCzQ.js";import"./index-_KTIbN_h.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DwR4aeS8.js";import"./redux-toolkit.esm-BUdo2QxC.js";import"./axisSelectors-PqraCkCz.js";import"./diverging-CusdIQBF.js";import"./CartesianAxis-0AMLv42x.js";import"./Layer-BmyQDs10.js";import"./types-CoQ-r3jI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ytPcz_9b.js";import"./index-DxdHSYSM.js";import"./index-Bdfz6LW7.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DmRWmWa4.js";import"./index-B4BILKb8.js";import"./fillDefinitions-Bwl4qz_p.js";import"./CartesianChart-JbdPMehB.js";import"./chartDataContext-P8X1kP1S.js";import"./CategoricalChart-DPybnxpq.js";import"./Symbols-CD7OAcdg.js";import"./symbol-CNmvlEba.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C7Nwy1X4.js";import"./uniqBy-t7ErLZtv.js";import"./iteratee-Bj0e5Tg7.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BBiDz2Wp.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CZhBcg_6.js";import"./useAnimationId-Bo8K4May.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-xEZaao2I.js";import"./tooltipContext-vfnjW5eb.js";import"./ErrorBarContext-CmF6j8Fe.js";import"./activeStyles-BJXYNeHf.js";import"./SetGraphicalItem-DvG7pfje.js";import"./getZIndexFromUnknown-jnEuF8-N.js";import"./useEffectiveDataKey-NCvVgOOs.js";import"./useZoomAwareAnimation-D9CWBFDf.js";import"./omit-CjyHmThP.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
