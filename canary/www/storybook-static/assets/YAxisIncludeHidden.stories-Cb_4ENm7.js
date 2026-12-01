import{r as f,R as e}from"./iframe-_edrTKo7.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DevdFCaj.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CY3VzQSB.js";import{C as k}from"./ComposedChart-YTq9XGV_.js";import{X as K}from"./XAxis-BzyJJJcB.js";import{L as v}from"./Legend-9U1zvKcb.js";import{B as a}from"./Bar-D8L7n3Mg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D5wU5R1X.js";import"./get-CjriyByo.js";import"./Label-C3gg6IX0.js";import"./Text-BVXPpqb-.js";import"./ZIndexLayer-DrZ_hTPq.js";import"./index-CzOP-yrG.js";import"./index-SVtwDsGa.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DX0nC5Da.js";import"./redux-toolkit.esm-DG8fPjoI.js";import"./axisSelectors-hL14Rc6a.js";import"./diverging-CUcZ0OFm.js";import"./CartesianAxis-DdUgF-Fs.js";import"./Layer-DjLdTxe5.js";import"./types-CmeI-AS8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bgkkj0Eo.js";import"./index-BiI984_a.js";import"./index-BSkVJan1.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CWOoipnq.js";import"./index-DH32WBOU.js";import"./fillDefinitions-CqZrwjM2.js";import"./CartesianChart-BhARzeBg.js";import"./chartDataContext-DkP3BqKL.js";import"./CategoricalChart-V8psX928.js";import"./Symbols-C0J6xNmi.js";import"./symbol-D2i6Ibgb.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DWhMk_2z.js";import"./uniqBy-B7qa-xJ6.js";import"./iteratee-lgyAkCig.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Bdzhhwkz.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-ZHWOC6D5.js";import"./useAnimationId-BKW7o6wV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BkFKfXEe.js";import"./tooltipContext-DaLes6gW.js";import"./ErrorBarContext-QQ7M9WvC.js";import"./activeStyles-gBpV9a92.js";import"./SetGraphicalItem-DwS6UZko.js";import"./getZIndexFromUnknown-C8pTfLbG.js";import"./useEffectiveDataKey-AoLjMwr0.js";import"./omit-DnS2n3VB.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
