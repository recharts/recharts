import{R as t}from"./iframe-CVQ9eNqF.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BkrkIosi.js";import{R as l}from"./zIndexSlice-DSqj9G_1.js";import{C as x}from"./ComposedChart-CXEtKfug.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BC7NNH14.js";import{L as a}from"./Line-BoIDaYXS.js";import{X as c}from"./XAxis-BrFzHzDZ.js";import{T as g}from"./Tooltip-Dk5Tt5nu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-m0dFQ-Jg.js";import"./get-DkFe6FfX.js";import"./Label-Y_aN1eMW.js";import"./Text-Dj-idpOS.js";import"./ZIndexLayer-BpXyru2J.js";import"./index-u_FAiMHJ.js";import"./index-CVRp6iGI.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CLAz-p7X.js";import"./redux-toolkit.esm-D4P5sVck.js";import"./zoomAnimationRegistry-kln_kgbv.js";import"./renderedTicksSlice-B9uP2AGR.js";import"./index-DejrbJZI.js";import"./index-Cgz4q_KN.js";import"./axisSelectors-DEShhqrd.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bp1iOHkL.js";import"./tags-1ets24TJ.js";import"./Layer-DRGGMU5M.js";import"./types-CjJoEMRK.js";import"./getTicks-Cqf3jOJA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Kw_HxguG.js";import"./index--WlNkyyn.js";import"./fillDefinitions-DHAcs43A.js";import"./CartesianChart-CBH5RD6w.js";import"./chartDataContext-apoSiHOY.js";import"./CategoricalChart-bksRM-dT.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C65CH74q.js";import"./Rectangle-Dr7N6QRR.js";import"./useAnimationId-EJzR5yif.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CS6tiI2R.js";import"./tooltipContext-CHNNgtDb.js";import"./ErrorBarContext-gUc8tj5N.js";import"./activeRowSelectors-DB15qMqy.js";import"./activeStyles-D3znnRTx.js";import"./SetGraphicalItem-DG-TPVMb.js";import"./getZIndexFromUnknown-Ba6uRXnI.js";import"./useEffectiveDataKey-C9nsfAbf.js";import"./Curve-D3Ym5piR.js";import"./step-DSRgrht1.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BSDHrcgJ.js";import"./Dot-D73dhZhF.js";import"./Symbols-D8pDp4Yt.js";import"./symbol-BuwMa2U2.js";import"./useIsDotOffScreen-C45ifKhl.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CPxfQF1W.js";import"./Sector-CHnn-rOa.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
