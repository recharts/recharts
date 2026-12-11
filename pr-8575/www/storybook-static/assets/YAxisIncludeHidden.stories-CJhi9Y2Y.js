import{r as f,R as e}from"./iframe-4f-HFhlM.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DOgKh653.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-drPmQnrg.js";import{C as k}from"./ComposedChart-BLS2Aus0.js";import{X as K}from"./XAxis-og0b5jSx.js";import{L as v}from"./Legend-DfiSNTg0.js";import{B as a}from"./Bar-DvLTMPPg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DacfeUZu.js";import"./get-DkFe6FfX.js";import"./Label-BiFEraMA.js";import"./Text-D71TzYZQ.js";import"./ZIndexLayer-D-TJMJ-r.js";import"./index-CeGp_-pT.js";import"./index-DX-ld6XH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-QV0CrjkS.js";import"./redux-toolkit.esm-BsJcpSxt.js";import"./axisSelectors-DmtGRrY-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DLWd-Zt-.js";import"./tags-1ets24TJ.js";import"./Layer-D_1A07Nk.js";import"./types-B5wgVtcJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DtNMbEC3.js";import"./index-VGCAuFiR.js";import"./index-93QH3YGy.js";import"./RechartsWrapper-u5kpO-su.js";import"./index-CksMd-09.js";import"./fillDefinitions-B1tpgbHE.js";import"./CartesianChart-BsiS_Jj5.js";import"./chartDataContext-C19MtRPO.js";import"./CategoricalChart-Drz8Ce9c.js";import"./Symbols-DXj4VI75.js";import"./symbol-joxTVR-o.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DYKNxdkM.js";import"./Rectangle-DJn4HGhq.js";import"./useAnimationId-DZpUzi2C.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BsghpWA3.js";import"./tooltipContext-DnkCYnUs.js";import"./ErrorBarContext-R14U8pdj.js";import"./activeStyles-D2t55v_i.js";import"./SetGraphicalItem-DII3n6sf.js";import"./getZIndexFromUnknown-C3wrn-zf.js";import"./useEffectiveDataKey-DEsdYQ8Y.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
