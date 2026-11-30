import{r as f,R as e}from"./iframe-BQp9AnkL.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BntSr9kw.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D9wrM57n.js";import{C as k}from"./ComposedChart-CXmf4V0T.js";import{X as K}from"./XAxis-BH-adoyq.js";import{L as v}from"./Legend-DJDmQU-s.js";import{B as a}from"./Bar-Btxbb7fv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fP7-2mji.js";import"./get-CjriyByo.js";import"./Label-oOM1mTcp.js";import"./Text-CAKUvfmy.js";import"./ZIndexLayer-jhG-fbGs.js";import"./index-ubZTHwgm.js";import"./index-bFkhS2nS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-T84K88Va.js";import"./redux-toolkit.esm-Cn35XGNh.js";import"./axisSelectors-1gXggY_X.js";import"./diverging-ydjON069.js";import"./CartesianAxis-ngxTJY09.js";import"./Layer-B_KOLTQx.js";import"./types-HXvmeqY9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-HTJnYnNE.js";import"./index-ZFQ6GX62.js";import"./index-C6Q9mS4C.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-1jly2IcK.js";import"./index-BiKaegDd.js";import"./fillDefinitions-I5u7OrRY.js";import"./CartesianChart-0nrbAMn1.js";import"./chartDataContext-u1zejJMd.js";import"./CategoricalChart-BLmneoUF.js";import"./Symbols-2CTdILp9.js";import"./symbol-Dh55Irfr.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BUJvwAcY.js";import"./uniqBy-49nP1pe0.js";import"./iteratee-CjmEdIh3.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-nxBiU6Af.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-VEb7PpYV.js";import"./useAnimationId-CJe5RVzJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dfv9rwr2.js";import"./tooltipContext-CAF5Xb9N.js";import"./ErrorBarContext-Cc4wkcU2.js";import"./activeStyles-BaH7o0-P.js";import"./SetGraphicalItem-DR6MrOz4.js";import"./getZIndexFromUnknown-BzwbwD_P.js";import"./useEffectiveDataKey-qqgjgFc2.js";import"./useZoomAwareAnimation-CafkW3ix.js";import"./omit-BlAP8aSY.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
