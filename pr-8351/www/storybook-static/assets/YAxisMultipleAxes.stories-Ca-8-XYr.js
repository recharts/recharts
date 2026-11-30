import{R as t}from"./iframe-CoitemY9.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-s-mqlIr3.js";import{R as l}from"./zIndexSlice-tSDLafkP.js";import{C as x}from"./ComposedChart-B-8PPNaI.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DlJn1U7K.js";import{L as a}from"./Line-bHaBqcgr.js";import{X as c}from"./XAxis-C9zQaaGH.js";import{T as g}from"./Tooltip-COdcKRB8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DIfTy_0H.js";import"./get-CjriyByo.js";import"./Label-CJbnRIeC.js";import"./Text-gTFPdgLI.js";import"./ZIndexLayer-CpQbGgp4.js";import"./index-D9vgxtqy.js";import"./index-BoizFSs8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DgTVb8H8.js";import"./redux-toolkit.esm-DZjEBF5g.js";import"./axisSelectors-DvGeTgsS.js";import"./diverging-DY8MEJ3W.js";import"./CartesianAxis-BjDoh6Nd.js";import"./Layer-C7w6qAUm.js";import"./types-DtNF1SDq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-oXncjmTa.js";import"./index-Cch4gJP6.js";import"./index-BW-0-kFC.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CUMuZT67.js";import"./index-CGidpMI0.js";import"./fillDefinitions-BAxmERRy.js";import"./CartesianChart-BAYM4uAm.js";import"./chartDataContext-B1wB3rCZ.js";import"./CategoricalChart-CKmtT13F.js";import"./dataEntryStyles-Dl6sLzUC.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CTzMalmu.js";import"./useAnimationId-Dv-mOEbt.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Da7ss05M.js";import"./tooltipContext-iU-Bvnpo.js";import"./ErrorBarContext-BdqcvXes.js";import"./activeStyles-Bw-q77XM.js";import"./SetGraphicalItem-B3EieuKO.js";import"./getZIndexFromUnknown-BGnMy4Df.js";import"./useEffectiveDataKey-Cz7i30oV.js";import"./omit-By1BZon_.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-CbB1sU8t.js";import"./Curve-Dq1Zs_0U.js";import"./step-CckGKeb7.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dh_OTYdF.js";import"./Dot-B98tfRt3.js";import"./Symbols-CS5ddPem.js";import"./symbol-BF1UWUpm.js";import"./getUniqPayload-5zI6vlfc.js";import"./uniqBy-B34E6Zfq.js";import"./iteratee-BV9XKhEl.js";import"./Cross-C8_uhgu9.js";import"./Sector-CUGVnv6o.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
