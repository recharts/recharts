import{R as t}from"./iframe-N76OpCzS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DZGYEbw4.js";import{R as l}from"./zIndexSlice-Tqcj6VRM.js";import{C as x}from"./ComposedChart-DlJhkuls.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DvOY0nAp.js";import{L as a}from"./Line-D3keXoCA.js";import{X as c}from"./XAxis-DmNcZQsd.js";import{T as g}from"./Tooltip-DAUJ4k7S.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-TV38mx.js";import"./get-DkFe6FfX.js";import"./Label-BF1dmjYX.js";import"./Text-CPcRzTh3.js";import"./ZIndexLayer-DM2-OSYd.js";import"./index-BpnJinDB.js";import"./index-DHqb46_r.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DqVKchIX.js";import"./redux-toolkit.esm-S2mOCsif.js";import"./axisSelectors-uVG132wl.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-m8-K0A5k.js";import"./tags-1ets24TJ.js";import"./Layer-C0LhKnCT.js";import"./types-CHt__MfM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-WQMkNgRN.js";import"./index-T0f1NrTp.js";import"./index-DClHje7h.js";import"./RechartsWrapper-Bd3Bt8nR.js";import"./index-BlnsenxF.js";import"./fillDefinitions-y1gn1Kyh.js";import"./CartesianChart-Na3e3JoN.js";import"./chartDataContext-CJM_YnMl.js";import"./CategoricalChart-B4QjSdfZ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BPsjQE1P.js";import"./Rectangle-CyeBEWWq.js";import"./useAnimationId-BtZurouq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bu-pQQ1o.js";import"./tooltipContext-Dj3kWNiG.js";import"./ErrorBarContext-CQC7Mf1R.js";import"./activeStyles-BMQChZ5z.js";import"./SetGraphicalItem-DGR-V1_x.js";import"./getZIndexFromUnknown-CMVG4otn.js";import"./useEffectiveDataKey-DJQ0lHWg.js";import"./useIsDotOffScreen-CYONnoex.js";import"./Curve-DPaUUi-P.js";import"./step-X-4YaLi9.js";import"./path-BBMZd4YL.js";import"./ActivePoints-XKuPSdUP.js";import"./Dot-Hxt6Qm55.js";import"./Symbols-BRRaucCm.js";import"./symbol-D04VEcPT.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bn06htte.js";import"./Sector-ZEOL32Xb.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
