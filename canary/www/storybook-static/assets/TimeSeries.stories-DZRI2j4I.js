import{R as e}from"./iframe-BBMbOc_X.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CdrPk8fy.js";import{R as h}from"./zIndexSlice-C-j-ysJz.js";import{C as g}from"./ComposedChart-D_NIzrbX.js";import{L as x}from"./Line-K7xr-BZ3.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-B5cT-2Tj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9y4Smr01.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-BeTziRrJ.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-8MmnZXzc.js";import"./index-yQOiBYZs.js";import"./index-BhjLNdLK.js";import"./Layer-B2ym0fDq.js";import"./Text-GVbWBXYP.js";import"./ZIndexLayer-BMpDpCdI.js";import"./Label-BbpM34ay.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Ciz-inVK.js";import"./types-Cn4iB_4h.js";import"./getTicks-DdQz47DB.js";import"./zoomAnimationRegistry-DCoLqKzc.js";import"./renderedTicksSlice-BnoezkN7.js";import"./index-BucAuAh5.js";import"./index-C8vAM4Xc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-Cc7XTECD.js";import"./RechartsWrapper-BPH3aO2D.js";import"./index-kpHcLiKp.js";import"./fillDefinitions-C23xpR-Q.js";import"./CartesianChart-Dd3zim4H.js";import"./chartDataContext-CsbOtlDt.js";import"./CategoricalChart-BUMWNF8C.js";import"./once-Cymp7K-m.js";import"./Curve-CFL6tDTd.js";import"./step-soJO17g7.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ZnFjz7QQ.js";import"./dataEntryStyles-CNdncmw2.js";import"./ActivePoints-CROGgONT.js";import"./Dot-CX-60fUB.js";import"./Symbols-BbIA_1kw.js";import"./symbol-GHnEWM3n.js";import"./activeStyles-CuvKckgj.js";import"./ErrorBarContext-GZKJQxyj.js";import"./SetGraphicalItem-5JCDKTz-.js";import"./useIsDotOffScreen-CIxKPGlo.js";import"./ActiveShapeUtils-CNfBFQwZ.js";import"./useEffectiveDataKey-ByTwycxx.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BRCDao09.js";import"./Rectangle-DRr31MY1.js";import"./util-Dxo8gN5i.js";import"./Sector-DNbCt4kk.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
