import{R as t}from"./iframe-pw1FC4AW.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BhMVQFTj.js";import{R as l}from"./zIndexSlice-iAouLKh8.js";import{C as x}from"./ComposedChart-BcwSn8Br.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-MTUZ4TXt.js";import{L as a}from"./Line-BWjYNLwe.js";import{X as c}from"./XAxis-C47YMdzH.js";import{T as g}from"./Tooltip-DaoNSV2G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D83-ev0V.js";import"./get-DkFe6FfX.js";import"./Label-CA2xSrLT.js";import"./Text-DuGs21c0.js";import"./ZIndexLayer-D8k3nAZu.js";import"./index-B-UuDP3s.js";import"./index-BDzaDQ2v.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-9nfBHfNI.js";import"./redux-toolkit.esm-CvVIelmo.js";import"./axisSelectors-DNfBD5-_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-COJWtDPl.js";import"./tags-1ets24TJ.js";import"./Layer-okuTi_Y_.js";import"./types-CfIWvhfq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BId3UrBn.js";import"./index-wR-m90Nl.js";import"./index-DirF9xsC.js";import"./RechartsWrapper-DXvCsTCA.js";import"./index-BhjOxBE8.js";import"./fillDefinitions-C1zvqsVP.js";import"./CartesianChart-7BllOkG7.js";import"./chartDataContext-fimPRh_C.js";import"./CategoricalChart-CjiVRipi.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BEqJ4T0U.js";import"./Rectangle-DZt1K44S.js";import"./useAnimationId-DvTKiKYc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CydntjuP.js";import"./tooltipContext-BenijHCv.js";import"./ErrorBarContext-Bmu0QTgC.js";import"./activeStyles-7Vv16Agk.js";import"./SetGraphicalItem-BYc-T66b.js";import"./getZIndexFromUnknown-BXO7Pz5Z.js";import"./useEffectiveDataKey-D2K9xkrF.js";import"./getMaxDotSize-BrIjeC6x.js";import"./Curve-DTKUWXHj.js";import"./step-DlldXyjQ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BRFSN3qA.js";import"./Dot-pX4039-K.js";import"./Symbols-D72G9oet.js";import"./symbol-dKLWsprx.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BsMow41M.js";import"./Sector-CTPdBi4H.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
