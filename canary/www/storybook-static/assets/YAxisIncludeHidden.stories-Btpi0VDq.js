import{r as f,R as e}from"./iframe-DNVIKvRV.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D2_MfbSv.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-EGKKax6F.js";import{C as k}from"./ComposedChart-DR-JLFVR.js";import{X as K}from"./XAxis-Bls4w4fQ.js";import{L as v}from"./Legend-OtfC7kkF.js";import{B as a}from"./Bar-DRqpoKjq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLKDVvrg.js";import"./get-DkFe6FfX.js";import"./Label-Dd8TjELc.js";import"./Text-ImmwMpcx.js";import"./ZIndexLayer-Akpva6c8.js";import"./index-BUiZeIds.js";import"./index-D1YPJHEp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJlVdb_3.js";import"./redux-toolkit.esm-Dbb46TLp.js";import"./axisSelectors-DY9OCNGL.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DsAHcrfS.js";import"./tags-1ets24TJ.js";import"./Layer-R6JCKlsr.js";import"./types-BJ1EmATB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbVQCepV.js";import"./index-COHWr3iQ.js";import"./index-DX4PbeDL.js";import"./RechartsWrapper-CrOf8K3F.js";import"./index-Cz5wHV_f.js";import"./fillDefinitions-DkIBoTBk.js";import"./CartesianChart-BFkG_t-n.js";import"./chartDataContext-Bebyjb2Y.js";import"./CategoricalChart-eTscwbQm.js";import"./Symbols-BOVOTdY_.js";import"./symbol-C8bgm2wu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C_mWPzfY.js";import"./Rectangle-rXKUPuYE.js";import"./useAnimationId-DXkSVqdj.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BNzq39we.js";import"./tooltipContext-38u6rq6q.js";import"./ErrorBarContext-Btt-N7DT.js";import"./activeStyles-BQO_M73m.js";import"./SetGraphicalItem-CPcgKfVN.js";import"./getZIndexFromUnknown-BHLEw89-.js";import"./useEffectiveDataKey-CoFjAcli.js";const Ee={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},be=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
