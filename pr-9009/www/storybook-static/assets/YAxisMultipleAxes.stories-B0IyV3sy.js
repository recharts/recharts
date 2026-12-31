import{R as t}from"./iframe-TePIxSql.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DFLkgane.js";import{R as l}from"./zIndexSlice-mXjMd11W.js";import{C as x}from"./ComposedChart-DasW_H1J.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CTLap3vm.js";import{L as a}from"./Line-C1fHQa1J.js";import{X as c}from"./XAxis-BSDS5UU6.js";import{T as g}from"./Tooltip-CvpEgpRT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B40xLmoh.js";import"./get-DkFe6FfX.js";import"./Label-Cwa8APwi.js";import"./Text-Cza809Kh.js";import"./ZIndexLayer-CLqUXpql.js";import"./index-BX-0FK-z.js";import"./index-DnU7MC24.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CoUNEuAt.js";import"./redux-toolkit.esm-BoeXorXw.js";import"./zoomAnimationRegistry-BR7Hstvk.js";import"./renderedTicksSlice-BvmhM-hi.js";import"./index-BPnoGM86.js";import"./index-ClMsjAiF.js";import"./axisSelectors-Bl1Uvdyp.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-6xEcO28-.js";import"./tags-1ets24TJ.js";import"./Layer-BmT2zrpG.js";import"./types-Bx3wykIu.js";import"./getTicks-CNisimwa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CHCTk-FV.js";import"./index-DPXaj-Ns.js";import"./fillDefinitions-DSiKr5Yq.js";import"./CartesianChart-CZNN-sEH.js";import"./chartDataContext-BkBYCvjE.js";import"./CategoricalChart-Dkos94GK.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BCnlLyFm.js";import"./Rectangle-jj8Ge-F5.js";import"./useAnimationId-DFCTbVkA.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMHAcSYP.js";import"./tooltipContext-DWpJlWfi.js";import"./ErrorBarContext-Cjl1VgU6.js";import"./activeRowSelectors-DQPNqsip.js";import"./activeStyles-BGV4sqyK.js";import"./SetGraphicalItem-dp8pD0-w.js";import"./getZIndexFromUnknown-C7Yuaye2.js";import"./useEffectiveDataKey-CFL4MbsO.js";import"./Curve-DNt5XYHW.js";import"./step-Cz87JRMM.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CNA0QD3r.js";import"./Dot-DnTwrhSy.js";import"./Symbols-BdarnX1D.js";import"./symbol-D-hoXxMK.js";import"./useIsDotOffScreen-C8hfFLGO.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CDqHA92S.js";import"./Sector-CXyzowrf.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
