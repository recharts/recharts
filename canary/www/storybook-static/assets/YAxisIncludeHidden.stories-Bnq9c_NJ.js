import{r as f,R as e}from"./iframe-cfXf34DH.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CTLk6JV3.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B2K6Az4H.js";import{C as k}from"./ComposedChart-BRMXiBoc.js";import{X as K}from"./XAxis-yQNuzLC_.js";import{L as v}from"./Legend-B3AKkWcv.js";import{B as a}from"./Bar-gbqPvihP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmNN-JDB.js";import"./get-cmkoey9f.js";import"./Label-D3XCo9Qu.js";import"./Text-C-r00mcG.js";import"./ZIndexLayer-D6DtRyp7.js";import"./index-Cet5XJi0.js";import"./index-DJWpyWfD.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Ij2nHsLp.js";import"./redux-toolkit.esm-B5MMgn46.js";import"./axisSelectors-DwTGNerh.js";import"./diverging-4eRiPiZm.js";import"./CartesianAxis-BPjNG-PL.js";import"./Layer-W8iqyjF8.js";import"./types-BevJxTxm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-xLWAMBBT.js";import"./index-CnUGVncs.js";import"./index-BtdtwX8E.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CgsKdOqN.js";import"./index-cHOTRa71.js";import"./fillDefinitions-CzSjeYJU.js";import"./CartesianChart-CoPowIr0.js";import"./chartDataContext-CRhsaI1Q.js";import"./CategoricalChart-B7JtOdWb.js";import"./Symbols-89AZcgqL.js";import"./symbol-BhTYskvZ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-jlB6OyfI.js";import"./uniqBy-DDcNupk3.js";import"./iteratee-Bk8kqBBy.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-B0XxBCef.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-PqjcKZxR.js";import"./useAnimationId-CX5rWjHS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-xzQkNYpt.js";import"./tooltipContext-fD27sUO-.js";import"./ErrorBarContext-C7Fny18E.js";import"./activeStyles-79tXKRH6.js";import"./SetGraphicalItem-Dv8AzFS7.js";import"./getZIndexFromUnknown-C-Q1qkQ4.js";import"./useEffectiveDataKey-BOH1ZbzN.js";import"./useZoomAwareAnimation-c4lzS-p7.js";import"./omit-D9v_i3Jt.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
