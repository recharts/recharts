import{r as f,R as e}from"./iframe-Rj1JtEmh.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BPM5clmt.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-ceCWHOp9.js";import{C as k}from"./ComposedChart-DU2NyNHH.js";import{X as K}from"./XAxis-C6WOXkh0.js";import{L as v}from"./Legend-Ba3mu92X.js";import{B as a}from"./Bar-BR3rKlKj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOZkznpS.js";import"./get-cmkoey9f.js";import"./Label-DbttauHL.js";import"./Text-CPxqMXT_.js";import"./ZIndexLayer-CFoVvSyw.js";import"./index-DX97U3Aa.js";import"./index-QdHlB42V.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DCdckXKh.js";import"./redux-toolkit.esm-Dnvq8dJX.js";import"./axisSelectors-BtmZ5kQy.js";import"./diverging-BS9Da6Co.js";import"./CartesianAxis-CHtTquIu.js";import"./Layer-BzsXRM-X.js";import"./types-FRrvCNoX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-mhFboIBa.js";import"./index-BxyKiGOh.js";import"./index-CURfV8pF.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-qkW0YLbB.js";import"./index-DHhBJZGE.js";import"./fillDefinitions-DngMCX0i.js";import"./CartesianChart-BVynXdWy.js";import"./chartDataContext-p68pHrIM.js";import"./CategoricalChart-7mMy9zKA.js";import"./Symbols-BJMzmucG.js";import"./symbol-Tm5qnoWs.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CuyslrrH.js";import"./uniqBy-OCBhpgmW.js";import"./iteratee-BiCypTx6.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CkvOOdG_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DaJ8Y9JF.js";import"./useAnimationId-R-Dec-Xv.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DOKoWIYH.js";import"./tooltipContext-BQFTA3bu.js";import"./ErrorBarContext-CC0kAHVZ.js";import"./activeStyles-DJG13_cb.js";import"./SetGraphicalItem-CmlCQrHu.js";import"./getZIndexFromUnknown-DL7HzmTp.js";import"./useEffectiveDataKey-DOiqxcZY.js";import"./useZoomAwareAnimation-BdJxTk47.js";import"./omit-D0uJq9JS.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
