import{r as f,R as e}from"./iframe-BMaSlBqH.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Cv6spYNK.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BdJPpV6C.js";import{C as k}from"./ComposedChart-CuwSUnc4.js";import{X as K}from"./XAxis-DrV0iSUP.js";import{L as v}from"./Legend-CC9tNlq7.js";import{B as a}from"./Bar-Bxay6XZE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cvtg2fCr.js";import"./get-DkFe6FfX.js";import"./Label-PRyCiySd.js";import"./Text-BTdnCmSc.js";import"./ZIndexLayer-BUNvczRu.js";import"./index-CGLaPiLS.js";import"./index-BuFYIQOa.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DpMj2chk.js";import"./redux-toolkit.esm-gGxiL5QF.js";import"./axisSelectors-7glOAHh5.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-EXg5IQ_s.js";import"./tags-1ets24TJ.js";import"./Layer-DPU6ij2L.js";import"./types-BSkTEAQV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Fivsf8I7.js";import"./index-k9EFS2Xn.js";import"./index-CRI1b6ef.js";import"./RechartsWrapper-DZinUeEs.js";import"./index-BV0zvuB0.js";import"./fillDefinitions-DuJjL5LP.js";import"./CartesianChart-DSByHnr1.js";import"./chartDataContext-BfSwShES.js";import"./CategoricalChart-CAwl6btJ.js";import"./Symbols-BtEKL0aV.js";import"./symbol-DxJVzLq_.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Ds7DtD-N.js";import"./Rectangle-Bz9PjttX.js";import"./useAnimationId-BNeCv6Sp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D4ArpX6b.js";import"./tooltipContext-DpTZtpeE.js";import"./ErrorBarContext-D9_P9ZX_.js";import"./activeRowSelectors-BfDCbJ6V.js";import"./activeStyles-hAU8Qw_o.js";import"./SetGraphicalItem-CKRZG9fB.js";import"./getZIndexFromUnknown-Ct_S2Ex2.js";import"./useEffectiveDataKey-DQ9vzGsM.js";import"./zoomAnimationRegistry-1rAjWHZq.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
