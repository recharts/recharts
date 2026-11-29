import{r as f,R as e}from"./iframe-BthJJtMy.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-gX6yrFLo.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DuSzC55-.js";import{C as k}from"./ComposedChart-BaCp9hgL.js";import{X as K}from"./XAxis-D2GHjuBf.js";import{L as v}from"./Legend-UyuvTPRY.js";import{B as a}from"./Bar-BsJ9tTQ7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDR7hVnD.js";import"./get-CjriyByo.js";import"./Label-BB6tQ8QD.js";import"./Text-C0_peqyI.js";import"./ZIndexLayer-DKAOaPHG.js";import"./index-DdQqCLDf.js";import"./index-cBtFJDmf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DMaZFOS9.js";import"./redux-toolkit.esm-zaIatNPm.js";import"./axisSelectors-D3Jak8_3.js";import"./diverging-BMBwCCuu.js";import"./CartesianAxis-ClGC_kWO.js";import"./Layer-DGSZXcBi.js";import"./types-DtoYKPT3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-_S0M9Blt.js";import"./index-D2WGxqzL.js";import"./index-BJ0i3tu6.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CwtoOEQw.js";import"./index-CqRnu5if.js";import"./fillDefinitions-DXNHL-kL.js";import"./CartesianChart-93tj7HfB.js";import"./chartDataContext-EWg6049N.js";import"./CategoricalChart-BzCPgZiD.js";import"./Symbols-BRI11Y-A.js";import"./symbol-CnjbTwih.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BgBEF3-w.js";import"./uniqBy-D72LkQs5.js";import"./iteratee-BSnsD20z.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-CuHjdOvE.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dg77FM7F.js";import"./useAnimationId-DFDtHr-t.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-gu2jr2_U.js";import"./tooltipContext-BmnBJlDa.js";import"./ErrorBarContext-D_1OtZZ8.js";import"./activeStyles-zzV9HTJz.js";import"./SetGraphicalItem-BS_Qt6oA.js";import"./getZIndexFromUnknown-DtYSaAgl.js";import"./useEffectiveDataKey-C1sQD_FN.js";import"./omit-Di0tAmV9.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
