import{r as f,R as e}from"./iframe-B_T8oiap.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BF7lj1V_.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cy51zyhH.js";import{C as k}from"./ComposedChart-DFQasZck.js";import{X as K}from"./XAxis-CI0scMAn.js";import{L as v}from"./Legend-mVtbqBqC.js";import{B as a}from"./Bar-CBJWTkOh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5JyEowAG.js";import"./get-DkFe6FfX.js";import"./Label-Dy4mTb6g.js";import"./Text-DpWcIPGL.js";import"./ZIndexLayer-DtTSTPym.js";import"./index-Ds1L3icu.js";import"./index-DSyMctSv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BNFU40U4.js";import"./redux-toolkit.esm-BTn8A5Ow.js";import"./axisSelectors-DtdxGdo6.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C0mhQSHX.js";import"./tags-1ets24TJ.js";import"./Layer-Beb9BqRQ.js";import"./types-DRV8myEZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-4WQ_SjJJ.js";import"./index-BQ2I9uWl.js";import"./index-BZqANZam.js";import"./RechartsWrapper-DqM8jpqb.js";import"./index-DpEyy-uS.js";import"./fillDefinitions-9HCqSvbr.js";import"./CartesianChart-DKJsM8RO.js";import"./chartDataContext-irrMg7K6.js";import"./CategoricalChart-CjYPGDut.js";import"./Symbols-Ga-fGo6S.js";import"./symbol-DjzGOr6K.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DTUFyOWQ.js";import"./Rectangle-B0VyCn-H.js";import"./useAnimationId-B6XmN604.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DrF1q3pd.js";import"./tooltipContext-BOZEt6C_.js";import"./ErrorBarContext-BkvMHWYA.js";import"./activeStyles-Da8bm1yp.js";import"./SetGraphicalItem-DjjVh0Lw.js";import"./getZIndexFromUnknown-C-le9Mcu.js";import"./useEffectiveDataKey-BcGwRxK3.js";const Ee={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},be=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,be as __namedExportsOrder,Ee as default};
