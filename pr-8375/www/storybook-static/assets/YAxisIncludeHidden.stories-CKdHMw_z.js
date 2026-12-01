import{r as f,R as e}from"./iframe-CQuaaQSv.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-wxb4Z8tl.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C5I-uEoH.js";import{C as k}from"./ComposedChart-DWVs4jV5.js";import{X as K}from"./XAxis-BuuOQkq9.js";import{L as v}from"./Legend-01saG-X7.js";import{B as a}from"./Bar-BrcA6pil.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dprj5PkH.js";import"./get-cmkoey9f.js";import"./Label-C3fvmerU.js";import"./Text-C8B-NUiD.js";import"./ZIndexLayer-eVgYGXZX.js";import"./index-Bem2MteB.js";import"./index-Cwr4otIo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CGtyaYM2.js";import"./redux-toolkit.esm-pvC8BMuV.js";import"./axisSelectors-BJIIFl54.js";import"./diverging-BbHLbzU6.js";import"./CartesianAxis-D9yAbVjh.js";import"./Layer-GLRo6Owp.js";import"./types-owfhHpOI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-wbpwCAkG.js";import"./index-CzxOIivO.js";import"./index-DUk2H0h2.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Dwz3ECS1.js";import"./index-ShFesvcg.js";import"./fillDefinitions-DBX3Yw5f.js";import"./CartesianChart-DjBIsyA2.js";import"./chartDataContext-jpYIoNkJ.js";import"./CategoricalChart-DhRBBf0O.js";import"./Symbols-CIeAZCS1.js";import"./symbol-ML8ApK38.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-6tx0w3D1.js";import"./uniqBy-eCW0OH5U.js";import"./iteratee-D0wbOwht.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CCzpohsb.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bfk_E7kq.js";import"./useAnimationId-CVfQoKGE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cy83hYLz.js";import"./tooltipContext-BH-6Bzpw.js";import"./ErrorBarContext-CfiGMsix.js";import"./activeStyles-Bu2Fpkow.js";import"./SetGraphicalItem-C7m07YTX.js";import"./getZIndexFromUnknown-NwO6KFBN.js";import"./useEffectiveDataKey-D3qaHpoL.js";import"./useZoomAwareAnimation-7qGZkiyF.js";import"./omit-BI3SKN8h.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
