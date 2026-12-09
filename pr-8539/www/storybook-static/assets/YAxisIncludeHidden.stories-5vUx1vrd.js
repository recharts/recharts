import{r as f,R as e}from"./iframe-kr0LkBgU.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Db-PfoKY.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-i2i9rpVo.js";import{C as k}from"./ComposedChart-BYlnYXuN.js";import{X as K}from"./XAxis-Tn3qz8Zb.js";import{L as v}from"./Legend-BF1PpXbc.js";import{B as a}from"./Bar-DeKGE6Bb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Buqalxji.js";import"./get-DkFe6FfX.js";import"./Label-BCvaCb_C.js";import"./Text-ghtRXVrh.js";import"./ZIndexLayer-MnlitPsG.js";import"./index-DqvUgKFb.js";import"./index-CPMl80wu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DUvrwbdR.js";import"./redux-toolkit.esm-D1t5hLeq.js";import"./axisSelectors-3phwB3pN.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CDok15Nj.js";import"./tags-1ets24TJ.js";import"./Layer-CELZ4qB5.js";import"./types-BC5h4g4S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-By2_kCZt.js";import"./index-DkEbRUA_.js";import"./index-Cg7BdCv_.js";import"./RechartsWrapper-U9wU2JCE.js";import"./index-BR2kXp1w.js";import"./fillDefinitions-DA3rzRtw.js";import"./CartesianChart-Bm5qi5qr.js";import"./chartDataContext-CpfY5xRc.js";import"./CategoricalChart-9bIOSGhK.js";import"./Symbols-B7yaX---.js";import"./symbol-m1LW3Z4S.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D6MWseci.js";import"./Rectangle-DvzQD1tB.js";import"./useAnimationId-CfqiN5Uy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CJmg0nVs.js";import"./tooltipContext-B2gyj3KL.js";import"./ErrorBarContext-DfHuhb1q.js";import"./activeStyles-DhcrpzI1.js";import"./SetGraphicalItem-CJTbqdeI.js";import"./getZIndexFromUnknown-QZQJpmEP.js";import"./useEffectiveDataKey-DcCHiSsy.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
