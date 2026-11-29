import{r as f,R as e}from"./iframe-B92na48I.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-EydTEFfS.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DW3y1ABj.js";import{C as k}from"./ComposedChart-CAoPp8dd.js";import{X as K}from"./XAxis-CxZvJIOE.js";import{L as v}from"./Legend-CYew3gco.js";import{B as a}from"./Bar-DrqIxvCP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DHZF0air.js";import"./get-CjriyByo.js";import"./Label-Crpjx1ju.js";import"./Text-BPGN8Jd5.js";import"./ZIndexLayer-CNpsMA2k.js";import"./index-St5GVOCn.js";import"./index-BUP1LnQ-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bl0uaXnM.js";import"./redux-toolkit.esm-Hqt_jeL3.js";import"./axisSelectors-DxYk_FL0.js";import"./diverging-oWGp4X9q.js";import"./CartesianAxis-ou2TV1V0.js";import"./Layer-CSkMjc0P.js";import"./types-UmPV5Hpb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D4V2BRFh.js";import"./index-Ctl_6pfh.js";import"./index-CaF59ucd.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-Byb9LK0l.js";import"./index-CvqTBBls.js";import"./fillDefinitions-EDWQam_6.js";import"./CartesianChart-CHKvVOda.js";import"./chartDataContext-CFBlzNQB.js";import"./CategoricalChart-DpOaLd4g.js";import"./Symbols-BLQydC5i.js";import"./symbol-Cgnsch1o.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DcVE0Bih.js";import"./uniqBy-uktRAi5x.js";import"./iteratee-CdU6DWeb.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-BgU-ys9D.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-XQDMAnFT.js";import"./useAnimationId-OzC2qqWk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-V0Ex0b07.js";import"./tooltipContext-BlHiToFs.js";import"./ErrorBarContext-DSmI776o.js";import"./activeStyles-Cm2KRlBC.js";import"./SetGraphicalItem-DMiaCKvC.js";import"./getZIndexFromUnknown-DJP-pgxg.js";import"./useEffectiveDataKey-CnYzPBM7.js";import"./omit-DPuzZ9IG.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
