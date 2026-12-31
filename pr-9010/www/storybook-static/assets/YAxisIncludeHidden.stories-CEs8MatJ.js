import{r as f,R as e}from"./iframe-j5n-ak9P.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BEi4Jyr9.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D2n8CObK.js";import{C as k}from"./ComposedChart-CUYW2mVB.js";import{X as K}from"./XAxis-dDi_e2KX.js";import{L as v}from"./Legend-CVcNoFmz.js";import{B as a}from"./Bar-DnvKCEN-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvv4D0o9.js";import"./get-DkFe6FfX.js";import"./Label-bLvmB8OI.js";import"./Text-CzD7_MoZ.js";import"./ZIndexLayer-DESt4Aik.js";import"./index-DQcmNSVg.js";import"./index-8XruwyLN.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-8JQ8Fcij.js";import"./redux-toolkit.esm-CUW6cEsC.js";import"./zoomAnimationRegistry-B0UNVgVE.js";import"./renderedTicksSlice-DApC_M6d.js";import"./index-z_Z7oGU5.js";import"./index-DWIrUoCq.js";import"./axisSelectors-Xt7VOpWZ.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BjYXU0ht.js";import"./tags-1ets24TJ.js";import"./Layer-C5OIJZfB.js";import"./types-DZYYsXib.js";import"./getTicks-CsCby9YI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Bs5QDBv3.js";import"./index-D7termeg.js";import"./fillDefinitions-DrfLNtVO.js";import"./CartesianChart-Dop_GBHj.js";import"./chartDataContext-MXTVVFKB.js";import"./CategoricalChart-C74Foe9t.js";import"./Symbols-BFdBgD3x.js";import"./symbol-B5GTFl1l.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CkFgg4qA.js";import"./Rectangle-3hjFU0y1.js";import"./useAnimationId-dkHgVeLE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-5eMEx_FC.js";import"./tooltipContext-DUmDujKf.js";import"./ErrorBarContext-BSzVMHeL.js";import"./activeRowSelectors-DtcoAm4P.js";import"./activeStyles-BDmvPcGm.js";import"./SetGraphicalItem-C1HkTZ6i.js";import"./getZIndexFromUnknown-QvpOgWxl.js";import"./useEffectiveDataKey-DK_apZri.js";import"./combineBarPosition-3TUphmd6.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
