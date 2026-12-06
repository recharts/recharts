import{r as f,R as e}from"./iframe-Cj0Sfzfp.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DkKsfIHG.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-L2Gg6a5O.js";import{C as k}from"./ComposedChart-CYNr76_A.js";import{X as K}from"./XAxis-ybxxusJj.js";import{L as v}from"./Legend-hngUQxW4.js";import{B as a}from"./Bar-B-BSTI2C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dd-m7H8d.js";import"./get-cmkoey9f.js";import"./Label-CYK0pNTO.js";import"./Text-Dmti1nfk.js";import"./ZIndexLayer-C5ZqiGx0.js";import"./index-Bw2IwkXu.js";import"./index-DZpI-JJO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_aKU8efK.js";import"./redux-toolkit.esm-DeRJgS-U.js";import"./axisSelectors-BQpPxuA3.js";import"./diverging-CnBcGPCa.js";import"./CartesianAxis-D6zlkVPY.js";import"./Layer--iYCqVGs.js";import"./types-BTOK3bfD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CGtENkhG.js";import"./index-BZnE1LoA.js";import"./index-QDSrjLxO.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BdnjrGGe.js";import"./index-CMKtQPcB.js";import"./fillDefinitions-CPBMySYV.js";import"./CartesianChart-DAV367Ig.js";import"./chartDataContext-zQffChOY.js";import"./CategoricalChart-2FJKxXry.js";import"./Symbols-DcNMTVeT.js";import"./symbol-BVF0I8-X.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C1U1qkTJ.js";import"./uniqBy-DV8lR_pQ.js";import"./iteratee-BEQ2LsCH.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BBKKcPlg.js";import"./Rectangle-BDQjPMQO.js";import"./useAnimationId-D_FMIVt6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BUTMKzIr.js";import"./tooltipContext-BmsrhCFu.js";import"./ErrorBarContext-CloZ3i_W.js";import"./activeStyles-BLANvGGQ.js";import"./SetGraphicalItem-CATKpuH1.js";import"./getZIndexFromUnknown-DOYrgu2m.js";import"./useEffectiveDataKey-DS4tUgTy.js";import"./useZoomAwareAnimation-BQ_9y47O.js";import"./omit-D1MrMd5l.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
