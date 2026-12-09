import{R as t}from"./iframe-QTBnpnD-.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CDgu9Yml.js";import{R as l}from"./zIndexSlice-J8dZteWZ.js";import{C as x}from"./ComposedChart-CbVPIQmN.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar--N67iRWJ.js";import{L as a}from"./Line-BpliJ9fE.js";import{X as c}from"./XAxis-DyYcOARr.js";import{T as g}from"./Tooltip-BSAAnT3w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqPTBhsP.js";import"./get-DleaNqK5.js";import"./Label-CKFxPOUD.js";import"./Text-DJ1qTUyL.js";import"./ZIndexLayer-ixIDrLJx.js";import"./index-CZJnvayc.js";import"./index-Cz169N7N.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cc1fddMM.js";import"./redux-toolkit.esm-hXmM-T6B.js";import"./axisSelectors-BLe7uPz-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BbYCRXuy.js";import"./Layer-Zs4nzhs8.js";import"./types-BnFewUmA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-qw8_KmfX.js";import"./index-Cus9SOef.js";import"./index-DO108U9B.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-EfA_r3ZY.js";import"./index-o1YSf-ed.js";import"./fillDefinitions-mLSplzgz.js";import"./CartesianChart-CLWVy31G.js";import"./chartDataContext-CPQTrIoT.js";import"./CategoricalChart-DDPgnD60.js";import"./dataEntryStyles-7AZ3-qUO.js";import"./Rectangle-tAYdJzfV.js";import"./useAnimationId-D4LFcsyy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRoxSitr.js";import"./tooltipContext-BTMrI4e4.js";import"./ErrorBarContext-C0ENTpHK.js";import"./activeStyles-CFD6ip_x.js";import"./SetGraphicalItem-CUQRvlSv.js";import"./getZIndexFromUnknown-CWDFjKIC.js";import"./useEffectiveDataKey-kM5wa7Ed.js";import"./omit-BjdUAqaA.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-BlP0oiFc.js";import"./Curve-CYyb0vHh.js";import"./step-DhyKMUA2.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BHiv3JCb.js";import"./Dot-DUWTjpCB.js";import"./Symbols-puAydr8_.js";import"./symbol-D9kME-g2.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D-LXCQSh.js";import"./Sector-DNGT1R5G.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
