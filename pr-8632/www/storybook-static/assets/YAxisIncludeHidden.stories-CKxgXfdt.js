import{r as f,R as e}from"./iframe-zN14JrNE.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-B14TZKBY.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-OhZdp9Nr.js";import{C as k}from"./ComposedChart-CUWkCOD7.js";import{X as K}from"./XAxis-6c-6Fx1r.js";import{L as v}from"./Legend-C5uO-ezk.js";import{B as a}from"./Bar-Ds_K4HiV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DN8Q4a0S.js";import"./get-DkFe6FfX.js";import"./Label-CMMhgTcs.js";import"./Text-CQDqo5PC.js";import"./ZIndexLayer-CZAReSIy.js";import"./index-CgkVAarX.js";import"./index-B6YgcAmF.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bunr2M5f.js";import"./redux-toolkit.esm-iaS6tUfF.js";import"./axisSelectors-rvfV3LgQ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CkDlzfzr.js";import"./tags-1ets24TJ.js";import"./Layer-CkSQeF9K.js";import"./types-s5GvO1EN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-hFEcgiaK.js";import"./index-DNHO_Sdj.js";import"./index-DaTFpj1P.js";import"./RechartsWrapper-CxyVY5Sf.js";import"./index-Bj6dmn0v.js";import"./fillDefinitions-lMOEArmz.js";import"./CartesianChart-Cv26Wwnx.js";import"./chartDataContext-DAMOtxbX.js";import"./CategoricalChart-kTp0c58-.js";import"./Symbols-CR5ovuny.js";import"./symbol-B0IPbJZN.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DDDTDgOu.js";import"./Rectangle-Dc974r7R.js";import"./useAnimationId-DBmrxtDl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D9wc2kwz.js";import"./tooltipContext-DZvKbOzC.js";import"./ErrorBarContext-C50I6CaZ.js";import"./activeStyles-D8KZ5dTW.js";import"./SetGraphicalItem-C7be782Q.js";import"./getZIndexFromUnknown-BzylpPUL.js";import"./useEffectiveDataKey-CQ5H4exv.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
