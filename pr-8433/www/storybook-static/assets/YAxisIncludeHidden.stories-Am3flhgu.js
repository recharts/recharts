import{r as f,R as e}from"./iframe-BZvJ1PM7.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BZqH_ii5.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C-GiFEVG.js";import{C as k}from"./ComposedChart-DJ6gHs6P.js";import{X as K}from"./XAxis-TRIdngzh.js";import{L as v}from"./Legend-BSBqx1qM.js";import{B as a}from"./Bar-xehN5cLV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGmd7J6b.js";import"./get-cmkoey9f.js";import"./Label-BoVTj495.js";import"./Text-FmpLt8Cr.js";import"./ZIndexLayer-hL0SmK00.js";import"./index-BtXYmnGB.js";import"./index-BUuvhhVH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B7OhplEi.js";import"./redux-toolkit.esm-BDtH1X8R.js";import"./axisSelectors-DSTvNXje.js";import"./diverging-DH-Qleto.js";import"./CartesianAxis-DPvYgiCW.js";import"./Layer-Dnf8nPwn.js";import"./types-WVK27M0H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-qxrocVJv.js";import"./index-DlsOTnqa.js";import"./index-Dn9O9r4e.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Dk-HdjXm.js";import"./index-Bax8DsWb.js";import"./fillDefinitions-B2BAUBhN.js";import"./CartesianChart-Dvkb8LSg.js";import"./chartDataContext-DO502E5z.js";import"./CategoricalChart-BKvy85zs.js";import"./Symbols-C1xQBc83.js";import"./symbol-D_Ma09Cd.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bh8OwQM6.js";import"./uniqBy-CbH-PTF7.js";import"./iteratee-CI_qFSmI.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-oXX26DHp.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CD-fMCpS.js";import"./useAnimationId-Dbyj16JX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJGYi4fc.js";import"./tooltipContext-BrWYFTMP.js";import"./ErrorBarContext-CzHdDCLf.js";import"./activeStyles-DsjY3PjB.js";import"./SetGraphicalItem-BnmO-A6A.js";import"./getZIndexFromUnknown-UIBq-1QN.js";import"./useEffectiveDataKey-C1IiMlcY.js";import"./useZoomAwareAnimation-BF8isBFK.js";import"./omit-BoaxdmiF.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
