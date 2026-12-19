import{r as f,R as e}from"./iframe-XS4B2g3a.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CehL9gsc.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C4iywRmo.js";import{C as k}from"./ComposedChart-BIMmyGCe.js";import{X as K}from"./XAxis-DI5iCR6E.js";import{L as v}from"./Legend-BPL_tYjh.js";import{B as a}from"./Bar-CxlooUWp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cd_RTWlE.js";import"./get-DkFe6FfX.js";import"./Label-eY9KIBG0.js";import"./Text-Jqds_VhH.js";import"./ZIndexLayer-CQ-T75kk.js";import"./index-Y9Rhs6rh.js";import"./index-BtgSxlWd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-bpLVCk5r.js";import"./redux-toolkit.esm-D_-egrGa.js";import"./axisSelectors-Bdp0vA1p.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-yib7gb_K.js";import"./tags-1ets24TJ.js";import"./Layer-lpzpwqMR.js";import"./types-C0SV9NMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B7bzkb46.js";import"./index-8c5WlgpL.js";import"./index-h2bMB0Xn.js";import"./RechartsWrapper-ZyHaY6GT.js";import"./index-iJW0u1vq.js";import"./fillDefinitions-BCkgSkxb.js";import"./CartesianChart-CziFnfJ6.js";import"./chartDataContext-wKuF9BEO.js";import"./CategoricalChart-CMqVDopo.js";import"./Symbols-BxLDHhHW.js";import"./symbol-IVdEWpxK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-NTIbzpIj.js";import"./Rectangle-BqAu19EB.js";import"./useAnimationId-SPTr1Zip.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-YfgdNiZD.js";import"./tooltipContext-B1UNUEWT.js";import"./ErrorBarContext-BmcUYtrH.js";import"./activeStyles-BEIHVCM-.js";import"./SetGraphicalItem-DfwV87hQ.js";import"./getZIndexFromUnknown-Cf20jf0h.js";import"./useEffectiveDataKey-GetV5F6X.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
