import{r as f,R as e}from"./iframe-D7HQm5gu.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CgxuqT-I.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bizxl71f.js";import{C as k}from"./ComposedChart-ClMHLPIX.js";import{X as K}from"./XAxis-LLcgxBtL.js";import{L as v}from"./Legend-BWDTD57Y.js";import{B as a}from"./Bar-CTfDk75f.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch1v2l1s.js";import"./get-DkFe6FfX.js";import"./Label-Btkvk_pp.js";import"./Text-XHHTUD7V.js";import"./ZIndexLayer-DrUEjs16.js";import"./index-oaUTTSVn.js";import"./index-BbIwdpRk.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B1gM04Rj.js";import"./redux-toolkit.esm-DZjuwEdY.js";import"./axisSelectors-BHDZJCOo.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-ClNcb_xb.js";import"./tags-1ets24TJ.js";import"./Layer-fwIj13xl.js";import"./types-C8O-i4qI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-PpbvF341.js";import"./index-C4k7cmok.js";import"./index-xQDLhQms.js";import"./RechartsWrapper-DLzmnOXa.js";import"./index-DhSh4TDi.js";import"./fillDefinitions-CDvuUuPU.js";import"./CartesianChart-SKRelaAU.js";import"./chartDataContext-v4Qim9MT.js";import"./CategoricalChart-DTQUmmdu.js";import"./Symbols-DRDFuZat.js";import"./symbol-f_y0cRx_.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DYIHTe9B.js";import"./Rectangle-CBzTLm8e.js";import"./useAnimationId-Cdfvtqv6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CAx73OSd.js";import"./tooltipContext-CQwcFk3Y.js";import"./ErrorBarContext-BUWgew1Y.js";import"./activeStyles-BHsQvkv_.js";import"./SetGraphicalItem-C9XHBDRl.js";import"./getZIndexFromUnknown-DX334JTD.js";import"./useEffectiveDataKey-BvdrB8IV.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
